import { z } from "zod";
import {
  getCookie,
  setCookie,
  deleteCookie,
  setResponseHeader,
} from "@tanstack/react-start/server";
import { supabaseAdmin as db } from "@/integrations/supabase/client.server";
import { TEMPLATE, roles, type Row } from "./domain";
export const tables = [
  "milestones",
  "permits",
  "inspections",
  "sub_documents",
  "rules_and_documents",
  "ai_decisions",
  "activity_log",
  "settings_and_leads",
] as const;
const cookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: "none" as const,
  partitioned: true,
  path: "/",
  maxAge: 86400 * 7,
};
async function hash(t: string) {
  return Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))),
  )
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("");
}
export async function session() {
  setResponseHeader("Cache-Control", "private, no-store");
  const token = getCookie("ctp-demo-v1");
  if (!token) return null;
  const { data, error } = await db
    .from("demo_sessions")
    .select("id,role")
    .eq("token_hash", await hash(token))
    .single();
  if (error) return null;
  return data;
}
export async function createDemo(role: (typeof roles)[number] = "Superintendent") {
  const token = crypto.randomUUID() + crypto.randomUUID();
  const id = crypto.randomUUID();
  const { error } = await db
    .from("demo_sessions")
    .insert({ id, token_hash: await hash(token), role });
  if (error) throw new Error("Cannot start demo");
  await Promise.all(
    tables.map(async (t) => {
      const { data, error: readError } = await db
        .from(t)
        .select("record_id,data")
        .eq("session_id", TEMPLATE);
      if (readError) throw new Error("Cannot read sample data");
      if (data?.length) {
        const { error: writeError } = await db
          .from(t)
          .insert(data.map((r) => ({ ...r, session_id: id })));
        if (writeError) {
          await db.from("demo_sessions").delete().eq("id", id);
          throw new Error("Cannot copy demo data");
        }
      }
    }),
  );
  setCookie("ctp-demo-v1", token, cookieOptions);
  return { id, role };
}
export async function snapshot() {
  const s = await session();
  const id = s?.id ?? TEMPLATE;
  const result: Record<string, Row[]> = {};
  await Promise.all(
    tables.map(async (t) => {
      const { data, error } = await db
        .from(t)
        .select("record_id,data")
        .eq("session_id", id)
        .order("record_id");
      if (error) throw new Error("Records unavailable");
      result[t] = (data ?? []).map((r) => ({
        record_id: r.record_id,
        data: typeof r.data === "object" && r.data && !Array.isArray(r.data) ? r.data : {},
      }));
    }),
  );
  if (s?.role === "Crew foreman") {
    result["milestones"] =
      result["milestones"]?.filter((r) => r.data["subcontractor"] === "Gulf Coast Concrete") ?? [];
    result["sub_documents"] =
      result["sub_documents"]?.filter((r) => r.data["subcontractor"] === "Gulf Coast Concrete") ??
      [];
    result["activity_log"] = [];
    result["ai_decisions"] = [];
    result["permits"] = [];
    result["inspections"] =
      result["inspections"]?.filter((r) => r.data["milestone"] === "MS-103") ?? [];
    result["settings_and_leads"] = [];
  }
  return { role: s?.role ?? "Superintendent", active: !!s, records: result };
}
export async function record(table: (typeof tables)[number], id: string, sid: string) {
  const { data, error } = await db
    .from(table)
    .select("data")
    .eq("session_id", sid)
    .eq("record_id", id)
    .single();
  if (error || !data) throw new Error("Record not found");
  return data.data;
}
export async function save(
  table: (typeof tables)[number],
  id: string,
  data: Record<string, unknown>,
  sid: string,
) {
  const { error } = await db
    .from(table)
    .upsert(
      { session_id: sid, record_id: id, data: z.record(z.string(), z.json()).parse(data) },
      { onConflict: "session_id,record_id" },
    );
  if (error) throw new Error("Record could not be saved");
}
export async function log(sid: string, role: string, action: string, detail: string) {
  await save(
    "activity_log",
    `LOG-${crypto.randomUUID()}`,
    {
      time: "2027-01-04 08:00 CT",
      person:
        role === "Safety manager"
          ? "Dana Brooks"
          : role === "Crew foreman"
            ? "Carlos Vega"
            : "Luis Moreno",
      role,
      action,
      detail,
    },
    sid,
  );
}
export async function destroy() {
  const s = await session();
  if (s) {
    const { error } = await db.from("demo_sessions").delete().eq("id", s.id);
    if (error) throw new Error("Deletion failed");
  }
  deleteCookie("ctp-demo-v1", cookieOptions);
}
export { db };
