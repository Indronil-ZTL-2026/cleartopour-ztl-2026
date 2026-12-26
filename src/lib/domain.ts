import { z } from "zod";
import type { Json } from "@/integrations/supabase/types";
export const TEMPLATE = "00000000-0000-0000-0000-000000000001";
export const CLOCK = "2027-01-04T08:00:00-06:00";
export const roles = ["Superintendent", "Safety manager", "Crew foreman", "Admin"] as const;
export const milestoneSchema = z.object({
  project: z.string(),
  name: z.string(),
  subcontractor: z.string(),
  planned_date: z.string(),
  started_date: z.string().nullable(),
  status: z.string(),
  permit: z.boolean(),
  inspection: z.boolean(),
  inspection_needed: z.boolean(),
  safety: z.boolean(),
  documents: z.boolean(),
  training: z.boolean(),
  danger: z.boolean(),
  score: z.number(),
  evidence: z.string(),
  blockers: z.array(z.string()),
  trade: z.string(),
});
export type Milestone = z.infer<typeof milestoneSchema>;
export type Row = { record_id: string; data: { [key: string]: Json | undefined } };
export function clearance(
  m: Pick<
    Milestone,
    "permit" | "inspection" | "inspection_needed" | "safety" | "documents" | "training" | "danger"
  >,
) {
  const gaps: string[] = [];
  let score = 0;
  if (m.permit) score += 25;
  else gaps.push("R1: Permit expired — prepare an extension request");
  if (m.inspection || !m.inspection_needed) score += 25;
  else gaps.push("R2: Required inspection not passed");
  if (m.safety) score += 20;
  else gaps.push("R5: Safety check missing");
  if (m.documents) score += 20;
  else gaps.push("R9: COI expired or contract missing");
  if (m.training) score += 10;
  else gaps.push("R9: Crew training record missing");
  if (m.danger) gaps.unshift("R3: Immediate danger — stop work");
  return {
    score,
    risk: score < 60 ? "High" : score < 85 ? "Medium" : "Low",
    gaps,
    status: gaps.length ? "Blocked" : "Ready for sign-off",
    reason: "Score reflects recorded permit, inspection, safety, subcontractor and crew evidence.",
  };
}
export const STOP =
  "Stop work and move people to safety. If anyone is hurt or trapped, call 911 now. Do not enter a collapsed trench.";
export function immediateDanger(text: string) {
  return /no trench box|unprotected trench|collapse|trapped|unconscious|gas smell|live wire|worker.{0,20}fall|sin (caja|protección)|derrumbe|atrapad|inconsciente|olor a gas|cable vivo|workers have been down/i.test(
    text,
  );
}
export const noteSchema = z.object({
  hazards: z.array(
    z.object({ fact: z.string(), quote: z.string(), rule_id: z.string().regex(/^R(?:[1-9]|10)$/) }),
  ),
  people_at_risk: z.string(),
  note_summary: z.string(),
});
export type NoteResult = z.infer<typeof noteSchema>;
export function normalize(t: string) {
  return t
    .toLowerCase()
    .replace(/[“”‘’"']/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
export function validNote(r: NoteResult, text: string) {
  return r.hazards.every((h) => h.quote.length > 0 && normalize(text).includes(normalize(h.quote)));
}
export function ruleNote(text: string): NoteResult {
  const hazards: NoteResult["hazards"] = [];
  const add = (re: RegExp, fact: string, rule_id: string) => {
    const match = text.match(re);
    if (match) hazards.push({ fact, quote: match[0], rule_id });
  };
  add(
    /(?:Trench[^.]*?\b[5-9]\s*feet[^.]*|[^.]*\b7\s*feet deep[^.]*)/i,
    "Trench depth 7 feet — protective system required unless an exception is established.",
    "R3",
  );
  add(/No trench box[^.]*/i, "No trench box recorded.", "R3");
  add(
    /The ladder[^.]*40 feet away/i,
    "Ladder 40 feet away — exceeds 25 feet of side travel.",
    "R4",
  );
  add(/[^.]*rain[^.]*/i, "Rain requires a new competent-person trench check.", "R5");
  return {
    hazards,
    people_at_risk: /Two workers/i.test(text) ? "Two workers" : "Not stated",
    note_summary: hazards.length
      ? "Recorded hazards need competent-person review."
      : "No matched hazards in sample rules; this is not a declaration that the site is safe.",
  };
}
export function permitDeadline(expires: string, clock = CLOCK) {
  const days = Math.ceil(
    (new Date(`${expires}T00:00:00-06:00`).getTime() - new Date(clock).getTime()) / 86400000,
  );
  return days >= 0 ? `Expires in ${days} days` : `Expired ${Math.abs(days)} days ago`;
}
export function reportDeadline(due: string, clock = CLOCK) {
  const minutes = Math.round((new Date(due).getTime() - new Date(clock).getTime()) / 60000);
  return minutes < 0
    ? `Overdue by ${Math.ceil(-minutes / 60)} hours`
    : `${Math.floor(minutes / 60)} hours ${minutes % 60} minutes left`;
}
export function runCases() {
  const base = {
    permit: true,
    inspection: false,
    inspection_needed: true,
    safety: true,
    documents: false,
    training: true,
    danger: false,
  };
  return [
    { name: "MS-103 two gaps", actual: clearance(base).score, expected: 55 },
    { name: "Renewed COI", actual: clearance({ ...base, documents: true }).score, expected: 75 },
    {
      name: "Inspection passed",
      actual: clearance({ ...base, documents: true, inspection: true }).score,
      expected: 100,
    },
    {
      name: "No inspection required",
      actual: clearance({ ...base, inspection_needed: false, documents: true }).score,
      expected: 100,
    },
    {
      name: "Danger always blocks",
      actual: clearance({ ...base, inspection: true, documents: true, danger: true }).status,
      expected: "Blocked",
    },
    { name: "Missing permit", actual: clearance({ ...base, permit: false }).score, expected: 30 },
    {
      name: "Sample note depth",
      actual: ruleNote("Trench on the east side is about 7 feet deep.").hazards[0]?.rule_id,
      expected: "R3",
    },
    {
      name: "Sample ladder distance",
      actual: ruleNote("The ladder is at the far end, about 40 feet away.").hazards[0]?.rule_id,
      expected: "R4",
    },
    {
      name: "Permit four days",
      actual: permitDeadline("2027-01-08"),
      expected: "Expires in 4 days",
    },
    {
      name: "Report 22h 30m",
      actual: reportDeadline("2027-01-05T06:30:00-06:00"),
      expected: "22 hours 30 minutes left",
    },
  ].map((t) => ({ ...t, pass: t.actual === t.expected }));
}
