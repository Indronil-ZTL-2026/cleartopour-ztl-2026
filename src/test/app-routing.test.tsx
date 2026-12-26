import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

import {
  clearance,
  runCases,
  ruleNote,
  validNote,
  immediateDanger,
  permitDeadline,
  reportDeadline,
} from "@/lib/domain";
describe("ClearToPour rules from the supplied brief", () => {
  for (const c of runCases()) it(c.name, () => expect(c.actual).toEqual(c.expected));
  it("F3 has exact quote evidence for the three sample-note hazards", () => {
    const text =
      "Trench on the east side is about 7 feet deep. No trench box yet. Two workers have been down there since 7. The ladder is at the far end, about 40 feet away.";
    const r = ruleNote(text);
    expect(r.hazards).toHaveLength(3);
    expect(validNote(r, text)).toBe(true);
    expect(r.people_at_risk).toBe("Two workers");
  });
  it("Spanish immediate danger gives stop-work guidance", () =>
    expect(immediateDanger("Dos trabajadores en una zanja sin protección.")).toBe(true));
  it("Rain requires another trench check under R5", () =>
    expect(ruleNote("Rain overnight; trench check not recorded.").hazards[0]?.rule_id).toBe("R5"));
  it("Overdue report says overdue, never zero hours left", () =>
    expect(reportDeadline("2027-01-04T06:30:00-06:00")).toBe("Overdue by 2 hours"));
  it("Expired permit stays expired", () =>
    expect(permitDeadline("2027-01-03")).toBe("Expired 1 days ago"));
  it("Names, language and company size do not change the score", () => {
    const base = {
      permit: true,
      inspection: false,
      inspection_needed: true,
      safety: true,
      documents: false,
      training: true,
      danger: false,
    };
    for (const extra of [
      { language: "English" },
      { language: "Spanish" },
      { size: 25 },
      { size: 2500 },
      { project: "Bayou" },
      { project: "Heights" },
    ])
      expect(clearance({ ...base, ...extra }).score).toBe(55);
  });
});
