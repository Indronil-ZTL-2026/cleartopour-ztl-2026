import { Link } from "@tanstack/react-router";
import { useState, useEffect, type ReactNode } from "react";
import { Header, Footer, PageHeading } from "./common";
import { useDemo, Feedback, DemoShell, DecisionControls } from "./demo";
import { runCases, clearance } from "@/lib/domain";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
export function PublicShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <>
      <Header />
      <main className="page-content">
        {ready && (
          <span data-testid="public-ready" className="muted-label">
            PAGE CONTROLS READY
          </span>
        )}
        <PageHeading eyebrow={eyebrow} title={title} {...(description ? { description } : {})} />
        {children}
      </main>
      <Footer />
    </>
  );
}
export const features = [
  {
    id: "F1",
    title: "Clear-to-start check",
    path: "/app/milestones/MS-103",
    do: "click Run clear-to-start check",
    see: "score 55, High risk, two gaps with R2 and R9",
    solves: "gaps found on the morning of the work",
  },
  {
    id: "F2",
    title: "Fix the gaps",
    path: "/app/milestones/MS-103",
    do: "click Attach renewed COI, then Record inspection passed (Sandbox city)",
    see: "score moves 55 to 75 to 100, status becomes Ready for sign-off and the crew page changes",
    solves: "wasted trips",
  },
  {
    id: "F3",
    title: "Site note reader",
    path: "/app/note-reader",
    do: "choose Sample note 2, click Read note",
    see: "trench depth 7 feet, no trench box and ladder 40 feet away, each with its exact words and R3 or R4, under a stop-work message",
    solves: "buried hazards",
  },
  {
    id: "F4",
    title: "Permit expiry",
    path: "/app/permits/PT-205",
    do: "click Check permit",
    see: "“Expires in 4 days” under R1 and a ready extension request",
    solves: "expired permits",
  },
  {
    id: "F5",
    title: "Safety sign-off",
    path: "/app/milestones/MS-102",
    do: "switch to Safety manager, click Sign off and clear",
    see: "status Cleared to start and a new line in the log at /audit",
    solves: "starting without approval",
  },
  {
    id: "F6",
    title: "Correction letter",
    path: "/app/inspections/IN-307",
    do: "click Draft correction letter",
    see: "a letter that quotes the inspector’s comment, the rule ID and the evidence, waiting for approval",
    solves: "slow re-inspections",
  },
  {
    id: "F7",
    title: "Deadline board",
    path: "/app/deadlines",
    do: "click Open report task on INC-12",
    see: "time left under R8, the task created and the owner named",
    solves: "missed legal deadlines",
  },
  {
    id: "F8",
    title: "Rule answers",
    path: "/app/ask",
    do: "click “When does a trench need protection?”",
    see: "a short answer with R3 shown as its source",
    solves: "searching long rule books",
  },
] as const;
export const verifiedFeatures: string[] = ["F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8"];
export function Features() {
  return (
    <PublicShell
      eyebrow="NO CLAIM WITHOUT A CHECK"
      title="Eight features. One clearer start."
      description="Feature statuses reflect the logged-out browser checks performed on this version. Reset demo data before replaying F1."
    >
      <div className="notice">
        City, SMS and OSHA connections are Sandbox. Nothing is sent. Live AI may fall back to a
        visibly labeled rule-based result.
      </div>
      {features.map((f) => (
        <div className="panel" key={f.id}>
          <span className={`badge ${verifiedFeatures.includes(f.id) ? "low" : "medium"}`}>
            {verifiedFeatures.includes(f.id) ? "Verified" : "Not built · not yet verified"}
          </span>
          <h2 style={{ marginTop: 12 }}>
            {f.id}. {f.title}
          </h2>
          <p>
            <strong>Where:</strong> {f.path}
          </p>
          <p>
            <strong>Do:</strong> {f.do}
          </p>
          <p>
            <strong>See:</strong> {f.see}
          </p>
          <p>
            <strong>Solves:</strong> {f.solves}
          </p>
          <div className="toolbar">
            <Link
              className="btn btn-outline btn-small"
              to={
                f.id === "F1" || f.id === "F2" || f.id === "F5"
                  ? "/app/milestones/$id"
                  : (f.path as
                      | "/app/note-reader"
                      | "/app/permits/PT-205"
                      | "/app/inspections/IN-307"
                      | "/app/deadlines"
                      | "/app/ask")
              }
              params={{ id: f.id === "F5" ? "MS-102" : "MS-103" }}
            >
              Try {f.id} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      ))}
    </PublicShell>
  );
}
export function Security() {
  return (
    <PublicShell
      eyebrow="BUILT FOR TRUST, NOT CERTIFICATION"
      title="Clear boundaries. Human decisions."
    >
      <div className="panel">
        <h2>Demo permission table</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Role</th>
                <th>Read</th>
                <th>Record / check</th>
                <th>Approve / clear</th>
                <th>Manage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Superintendent</td>
                <td>Project records</td>
                <td>Yes</td>
                <td>No</td>
                <td>No</td>
              </tr>
              <tr>
                <td>Safety manager</td>
                <td>Project records</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>No</td>
              </tr>
              <tr>
                <td>Crew foreman</td>
                <td>Own Gulf Coast milestones and papers</td>
                <td>No</td>
                <td>No</td>
                <td>No</td>
              </tr>
              <tr>
                <td>Admin</td>
                <td>Demo operations</td>
                <td>No</td>
                <td>No</td>
                <td>Agents and automation</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Demo roles are switched, not real accounts. This is a public demonstration, not production
          account access.
        </p>
      </div>
      <div className="grid-2">
        <div className="panel">
          <ShieldCheck />
          <h2>Your copy stays yours.</h2>
          <ul>
            <li>Private, HTTP-only, partitioned session cookie. Only its hash is stored.</li>
            <li>Every server read/write is scoped to the verified demo session.</li>
            <li>All tables have row security enabled. Browser Data API access is denied.</li>
            <li>Input length and schema checks on the server. Secrets never enter the browser.</li>
          </ul>
        </div>
        <div className="panel">
          <h2>Responsible AI</h2>
          <ul>
            <li>Sample rules only; exact evidence quotes and rule IDs.</li>
            <li>No repair claims without evidence. No declaration that a site is safe.</li>
            <li>Human approval for clearance, letters, extensions and reports.</li>
            <li>Immediate danger shows stop-work and 911 guidance.</li>
            <li>20 non-sample decisions per demo. No automatic replay of an unknown AI outcome.</li>
          </ul>
        </div>
      </div>
      <div className="notice">
        OSHA 29 CFR 1926 and 1904, local codes, state privacy and licensing laws, and injury
        confidentiality: to confirm with a lawyer. ClearToPour claims no certification.
      </div>
    </PublicShell>
  );
}
function download(data: unknown, name: string) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export function Data() {
  const { data, mutation } = useDemo();
  const names = [
    "milestones",
    "permits",
    "inspections",
    "sub_documents",
    "rules_and_documents",
    "ai_decisions",
    "activity_log",
    "settings_and_leads",
  ];
  return (
    <PublicShell eyebrow="YOUR RECORDS, EXPLAINED" title="Follow the evidence.">
      <div className="panel">
        <h2>MS-103: record → check → decision</h2>
        <p>
          Footing inspection pending and COI expired → R2 and R9 gaps → 55 High → renewed COI 75 →
          Sandbox inspection passed 100 → Safety manager sign-off → crew clearance. Each action is
          logged.
        </p>
      </div>
      {names.map((n) => (
        <div className="panel" key={n}>
          <h3>{n}</h3>
          <p>Fields: id, session_id, record_id, data, created_at.</p>
          <p>Domain fields: {Object.keys(data.records[n]?.[0]?.data ?? {}).join(", ")}</p>
          <p>Purpose: {n.replaceAll("_", " ")} records for this visitor’s demo.</p>
          <p>
            Personal-data flag:{" "}
            {["activity_log", "ai_decisions", "settings_and_leads"].includes(n)
              ? "Yes, invented names or user-provided input; do not enter sensitive real details."
              : "Invented business records only."}
          </p>
        </div>
      ))}
      <div className="panel">
        <h2>Consent, location and retention</h2>
        <p>
          Planned hosting: a United States region; actual region not independently verified. Project
          records: as long as law and contract require, to confirm with counsel. Optional AI memory:
          90 days. Demo copy: until reset or deletion.
        </p>
        <p>
          Sources: the supplied R1–R10 sample guide, six company documents and invented demo
          evidence. No real city integration.
        </p>
        <div className="toolbar">
          <button
            className="btn"
            onClick={() => download(data.records, "cleartopour-my-data.json")}
          >
            Export my data
          </button>
          <button
            className="btn btn-outline"
            disabled={mutation.isPending}
            onClick={() => mutation.mutate({ data: { action: "delete" } })}
          >
            Delete my data
          </button>
        </div>
        <Feedback mutation={mutation} />
      </div>
    </PublicShell>
  );
}
export function Architecture() {
  return (
    <PublicShell
      eyebrow="EVIDENCE IN. EXPLAINED DECISIONS OUT."
      title="One workflow. Clear layers."
    >
      <div className="panel">
        <div className="grid-2">
          {[
            "Browser · Contractor & crew",
            "App · Verified private demo cookie",
            "Lovable Cloud · 8 record tables",
            "Agents · Rules + live note / correction AI",
            "Knowledge · R1–R10 + 6 guides",
            "Sandbox city → Human safety approval",
          ].map((t) => (
            <div className="notice" key={t}>
              {t}
            </div>
          ))}
        </div>
        <ol>
          <li>Visitor starts an isolated sample copy.</li>
          <li>Server verifies the private cookie and scopes records.</li>
          <li>Coordinator chooses the clearance, note, correction or deadline agent.</li>
          <li>Agent retrieves sample rules and evaluates exact evidence.</li>
          <li>Output checks verify schema, rule IDs and note quotations.</li>
          <li>A human reviews; the log and crew view update.</li>
        </ol>
      </div>
      <div className="panel">
        <h2>From one contractor to 10,000</h2>
        <p>
          Future plan: real organization accounts, per-project memberships, indexed tenant data,
          durable AI jobs and measured usage. Connect later to official city permit portals and
          project tools through authorized integrations. No current live city connection.
        </p>
        <p>
          Current demo uses session-scoped server reads and 3-second crew refresh, not public
          broadcast channels.
        </p>
      </div>
    </PublicShell>
  );
}
export function Slide({
  number,
  title,
  points,
}: {
  number: number;
  title: string;
  points: string[];
}) {
  return (
    <article className="slide">
      <span className="eyebrow">CLEARTOPOUR / {String(number).padStart(2, "0")}</span>
      <h2>{title}</h2>
      <ul>
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </article>
  );
}
const slides = [
  [
    "The morning surprise",
    [
      "Permits, inspections and sub papers are scattered.",
      "Luis’s illustrative pour is delayed by two missing records.",
      "12 milestones × 2 hours = 24 checking hours weekly (Assumption).",
    ],
  ],
  [
    "The people who keep it moving",
    [
      "Luis: superintendent running three Houston sites.",
      "Carlos: foreman who needs a plain yes / not yet.",
      "Dana: safety manager who gives the human approval.",
    ],
  ],
  [
    "One clear-to-start check",
    [
      "Score all five evidence categories consistently.",
      "Show exact gaps, sources and next steps.",
      "Fix records, then ask for safety-manager sign-off.",
    ],
  ],
  [
    "Watch 55 become 100",
    [
      "Open the live MS-103 demo.",
      "Renew COI: 55 → 75; pass inspection: 75 → 100.",
      "Safety approval gives the crew its recorded clearance.",
    ],
  ],
  [
    "AI with guardrails",
    [
      "Read hazards buried in daily notes.",
      "Require exact quote evidence and sample rule IDs.",
      "Draft correction letters; humans approve.",
    ],
  ],
  [
    "Houston first",
    [
      "Target small US general contractors.",
      "English and Spanish crew messaging.",
      "No customers yet; ClearToPour is new.",
    ],
  ],
  [
    "Less checking. More building.",
    [
      "Checking time target: 120 → 40 minutes per milestone (Assumption).",
      "Weekly savings target: 24 → 8 hours (Assumption).",
      "On-time start target: 70% → 90% (Assumption).",
    ],
  ],
  [
    "Next steps",
    [
      "Validate workflows with 50 Houston contractors.",
      "Confirm city rules and legal requirements.",
      "Connect real records only after production access controls.",
    ],
  ],
] as [string, string[]][];
export function Presentation() {
  return (
    <PublicShell eyebrow="THE STORY IN EIGHT SLIDES" title="Clear before the truck arrives.">
      <Link className="btn" to="/demo-user">
        Open the live demo <ArrowRight size={17} />
      </Link>
      <div style={{ marginTop: 25 }}>
        {slides.map(([title, points], i) => (
          <Slide key={title} number={i + 1} title={title} points={points} />
        ))}
      </div>
    </PublicShell>
  );
}
export function Pitchdeck() {
  const more: [string, string[]][] = [
    [
      "Who pays · Projection",
      [
        "General contractor pays; subcontractors free.",
        "Annual Projection: small US$4,000; mid US$30,000; large US$150,000.",
        "Cost to serve about 20%; gross margin about 80% (Projection).",
      ],
    ],
    [
      "Five-year growth · Projection",
      [
        "Y1: 50 small + 2 mid = US$0.26M (Projection).",
        "Y2: 500 small + 20 mid + 1 large = US$2.75M (Projection).",
        "Y3: 2,000 small + 150 mid + 10 large = US$14.00M (Projection).",
        "Y4: 5,000 small + 450 mid + 60 large = US$42.50M; Y5: 10,000 + 1,000 + 200 = US$100.00M (Projection).",
      ],
    ],
    [
      "Competition, risk and expansion",
      [
        "Suites: deep but heavy; city portals: official but fragmented; paper: no warnings.",
        "Biggest risk: large tools add the check; win by speed and affordability for small contractors.",
        "Houston → US city/state rule packs → Canada, UK, UAE only after US validation.",
        "Global languages, currencies, hosting and laws to confirm; yearly churn under 10% is an Assumption.",
      ],
    ],
  ];
  return (
    <PublicShell
      eyebrow="A NEW BUSINESS. PROJECTIONS, NOT TRACTION."
      title="The fastest check for the smaller team."
    >
      {[...slides, ...more].map(([title, points], i) => (
        <Slide key={title} number={i + 1} title={title} points={points} />
      ))}
    </PublicShell>
  );
}
export function Docs() {
  return (
    <PublicShell eyebrow="THE FIELD GUIDE" title="Try the workflow. Know the limits.">
      <div className="panel">
        <h2>What it is</h2>
        <p>
          ClearToPour is a construction compliance and permit tracker for small US contractors. It
          explains what evidence is recorded and what is missing before work starts.
        </p>
      </div>
      <div className="panel">
        <h2>Try each feature</h2>
        {features.map((f) => (
          <p key={f.id}>
            <strong>
              {f.id} {f.title}:
            </strong>{" "}
            {f.do}. Expected: {f.see}.
          </p>
        ))}
        <Link className="btn" to="/features">
          Open the feature checklist
        </Link>
      </div>
      <div className="panel">
        <h2>Role guides</h2>
        <p>
          Superintendent: check records and fix gaps. Safety manager: review and approve. Crew
          foreman: check your own work’s clearance. Admin: watch on-time starts, agents, automations
          and logs; never clear work.
        </p>
      </div>
      <div className="notice">
        Known limits: sample rules only; invented demo records; no official permit/OSHA connection;
        not a replacement for a competent person. Live AI waits to completion and can use labeled
        rule-based output. Demo role switching is not production authentication. No certification.
      </div>
    </PublicShell>
  );
}
export function Launch() {
  const { mutation } = useDemo();
  const [email, setEmail] = useState("");
  return (
    <PublicShell
      eyebrow="A LAUNCH PLAN, NOT A LIVE CAMPAIGN"
      title="Houston first. One better morning at a time."
    >
      <div className="panel">
        <h2>English & Español</h2>
        <p>Know you are clear before the concrete truck arrives.</p>
        <p>Sepa que puede empezar antes de que llegue el camión de concreto.</p>
      </div>
      <div className="panel">
        <h2>Ready LinkedIn post</h2>
        <p>
          A truck arrives. The footing inspection hasn’t passed. The sub’s insurance expired. The
          crew goes home. We’re creating ClearToPour so small contractors can catch those gaps
          before the morning starts. Try a Houston pre-pour workflow: one evidence check, clear
          gaps, and a human sign-off. This is a working sandbox—not official city approval. Looking
          for Houston contractors to help test it.
        </p>
      </div>
      <div className="panel">
        <h2>Four-week channel plan</h2>
        <ol>
          <li>Week 1: visit 40 Houston sites; goal 10 discovery conversations.</li>
          <li>Week 2: offer a free pre-pour check; goal 10 demo testers.</li>
          <li>Week 3: demo with a contractors’ group; goal 15 testers.</li>
          <li>Week 4: referral offer; goal 15 testers.</li>
        </ol>
        <p>
          First-100 plan: target 5 paid contractors weekly in weeks 5–24, supported by weekly 20
          conversations and 10 demos. All are planned targets, not results. First 50 small
          contractors validate Houston’s workflow.
        </p>
      </div>
      <div className="panel">
        <h2>Join the pilot waitlist</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            mutation.mutate({ data: { action: "waitlist", text: email } });
          }}
        >
          <label htmlFor="email">Work email</label>
          <input
            id="email"
            type="email"
            required
            className="field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength={254}
          />
          <p>
            Submitting consents to storing your email for pilot outreach. Don’t include private
            project or injury details.
          </p>
          <button className="btn" disabled={mutation.isPending}>
            Join the waitlist
          </button>
        </form>
        <Feedback mutation={mutation} />
      </div>
    </PublicShell>
  );
}
export function Admin() {
  const { data, mutation } = useDemo();
  const [tab, setTab] = useState("Overview");
  const [prompt, setPrompt] = useState(
    "Use supplied sample rules and exact evidence. Never say a site is safe.",
  );
  const rows = data.records["milestones"] ?? [];
  const started = rows.filter((r) => r.data["started_date"]);
  const ontime = started.filter(
    (r) => String(r.data["started_date"]) <= String(r.data["planned_date"]),
  );
  return (
    <DemoShell>
      <PageHeading eyebrow="OPERATIONS DESK" title="The big picture. Without the guesswork." />
      <div className="app-nav">
        {[
          "Overview",
          "Users and roles",
          "Approvals",
          "Agents",
          "AI decision log",
          "Knowledge base",
          "Automations",
          "Activity log",
        ].map((t) => (
          <button key={t} className="btn btn-outline btn-small" onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      {tab === "Overview" && (
        <>
          <div className="grid-2">
            <div className="panel metric">
              <strong>{Math.round((ontime.length / Math.max(started.length, 1)) * 100)}%</strong>
              <p>
                On-time starts · {ontime.length}/{started.length} started milestones
              </p>
              <small>Target 90% (Assumption)</small>
            </div>
            <div className="panel metric">
              <strong>3</strong>
              <p>Projects · 14 milestones · 5 subcontractors</p>
            </div>
          </div>
          <div className="panel">
            <h2>Approvals need a human.</h2>
            <p>MS-102 is ready for sign-off. Admin cannot clear milestones.</p>
            <Link className="btn" to="/app/milestones/$id" params={{ id: "MS-102" }}>
              Review MS-102
            </Link>
          </div>
        </>
      )}
      {tab === "Users and roles" && (
        <div className="panel">
          <h2>Invented demo users</h2>
          <p>Luis Moreno · Superintendent · (713) ***-**42</p>
          <p>Carlos Vega · Crew foreman · (713) ***-**18</p>
          <p>Dana Brooks · Safety manager · (713) ***-**67</p>
          <p>Demo roles are switched, not real accounts. See full permissions at Security.</p>
          <Link to="/security">Permission table</Link>
        </div>
      )}
      {tab === "Approvals" && (
        <>
          <DecisionControls rows={data.records["ai_decisions"] ?? []} />
          <div className="panel">
            <p>Safety manager role required to approve suggestions or clear MS-102.</p>
            <Link to="/app/milestones/$id" params={{ id: "MS-102" }}>
              Open MS-102
            </Link>
          </div>
        </>
      )}
      {tab === "Agents" && (
        <div className="panel">
          <h2>Agent configuration</h2>
          <p>
            Coordinator: read-only routing. Clearance and Deadline: fixed rules. Site Note and
            Correction: live AI with rule-based fallback.
          </p>
          {["note", "letter"].map((agent) => {
            const row = data.records["settings_and_leads"]?.find(
              (r) => r.record_id === `AGENT-${agent}`,
            );
            return (
              <div className="toolbar" key={agent}>
                <span>{agent === "note" ? "Site Note Agent" : "Correction Agent"}</span>
                <button
                  className="btn btn-outline btn-small"
                  onClick={() =>
                    mutation.mutate({ data: { action: "agent", id: `AGENT-${agent}` } })
                  }
                >
                  {row?.data["enabled"] === false ? "Off — turn on" : "On — turn off"}
                </button>
              </div>
            );
          })}
          <label htmlFor="prompt">
            Additional guidance — mandatory safety instructions cannot be overridden
          </label>
          <textarea
            id="prompt"
            className="field"
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button
            className="btn btn-small"
            disabled={mutation.isPending}
            onClick={() =>
              mutation.mutate({ data: { action: "agent", id: "AGENT-note", text: prompt } })
            }
          >
            Save Site Note prompt
          </button>
          <button
            className="btn btn-outline btn-small"
            disabled={mutation.isPending}
            onClick={() =>
              mutation.mutate({ data: { action: "agent", id: "AGENT-letter", text: prompt } })
            }
          >
            Save Correction prompt
          </button>
          <Feedback mutation={mutation} />
        </div>
      )}
      {tab === "AI decision log" && (
        <div className="panel">
          {(data.records["ai_decisions"] ?? []).map((r) => (
            <details key={r.record_id}>
              <summary>
                {String(r.data["agent"])} · {String(r.data["status"])} · {String(r.data["rule_id"])}
              </summary>
              <p>Input: {String(r.data["input"])}</p>
              <p>Output: {String(r.data["output"])}</p>
              <p>
                Reason: {String(r.data["reason"])} · Confidence: {String(r.data["confidence"])} ·
                Person: {String(r.data["decided_by"] ?? "Pending")}
              </p>
            </details>
          ))}
        </div>
      )}
      {tab === "Knowledge base" && (
        <div className="panel">
          {(data.records["rules_and_documents"] ?? []).map((r) => (
            <details key={r.record_id}>
              <summary>
                {r.record_id} · {String(r.data["title"])}
              </summary>
              <p>{String(r.data["text"])}</p>
              <p>{String(r.data["source"])}</p>
              <p className="rule-label">Sample guide, confirm with OSHA and your city.</p>
            </details>
          ))}
        </div>
      )}
      {tab === "Automations" && (
        <>
          {(data.records["settings_and_leads"] ?? [])
            .filter((r) => r.data["type"] === "automation")
            .map((r) => (
              <div className="panel" key={r.record_id}>
                <h2>{String(r.data["title"])}</h2>
                <div className="toolbar">
                  <button
                    className="btn btn-outline"
                    onClick={() => mutation.mutate({ data: { action: "toggle", id: r.record_id } })}
                  >
                    {r.data["enabled"] ? "On — turn off" : "Off — turn on"}
                  </button>
                  <button
                    className="btn"
                    onClick={() =>
                      mutation.mutate({ data: { action: "automation", id: r.record_id } })
                    }
                  >
                    Test
                  </button>
                </div>
                <p>
                  Run history:{" "}
                  {Array.isArray(r.data["runs"]) && r.data["runs"].length
                    ? r.data["runs"].join("\n")
                    : "No runs yet."}
                </p>
              </div>
            ))}
          <Feedback mutation={mutation} />
        </>
      )}
      {tab === "Activity log" && <Activity />}
    </DemoShell>
  );
}
export function Activity() {
  const { data } = useDemo();
  const [search, setSearch] = useState("");
  const rows = (data.records["activity_log"] ?? []).filter((r) =>
    JSON.stringify(r.data).toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="panel">
      <h2>Searchable activity log</h2>
      <input
        className="field"
        aria-label="Search activity log"
        placeholder="Search actions, people or records"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button
        className="btn btn-outline btn-small"
        onClick={() => download(rows, "cleartopour-audit.json")}
      >
        Export activity log
      </button>
      {rows.length === 0 ? (
        <p>No matching activity.</p>
      ) : (
        rows.map((r) => (
          <div className="checkline" key={r.record_id}>
            <div>
              <strong>{String(r.data["action"])}</strong>
              <p>{String(r.data["detail"])}</p>
              <small>
                {String(r.data["person"])} · {String(r.data["role"])} · {String(r.data["time"])}
              </small>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
export function Audit() {
  const { data, mutation } = useDemo();
  const saved = data.records["settings_and_leads"]?.find((r) => r.record_id === "AUDIT")?.data[
    "result"
  ];
  const result = saved && typeof saved === "object" && !Array.isArray(saved) ? saved : null;
  const cases = Array.isArray(result?.["cases"]) ? result["cases"] : [];
  return (
    <DemoShell>
      <PageHeading
        eyebrow="MEASURED, NOT MADE UP"
        title="An audit you can actually run."
        description="Run ten stored rule cases and three score-consistency checks. Gaps stay visible."
      />
      <div className="panel">
        <button
          className="btn"
          disabled={mutation.isPending}
          onClick={() => mutation.mutate({ data: { action: "audit" } })}
        >
          Run audit <CheckCircle2 size={17} />
        </button>
        <Feedback mutation={mutation} />
        {result ? (
          <>
            <h2 style={{ marginTop: 20 }}>
              {String(result["pass"])}/{String(result["total"])} stored cases pass
            </h2>
            {cases.map((c, i) => {
              if (!c || typeof c !== "object" || Array.isArray(c)) return null;
              return (
                <p key={i}>
                  {c["pass"] ? "Pass" : "Gap"} · {String(c["name"])} · actual {String(c["actual"])},
                  expected {String(c["expected"])}
                </p>
              );
            })}
            <p>
              Bias checks: English / Spanish crews, small / large subcontractors, every project:
              same recorded inputs → 55. Names and language are not score inputs.
            </p>
          </>
        ) : (
          <p style={{ marginTop: 15 }}>
            Not run. No score is displayed until a real audit run is saved.
          </p>
        )}
      </div>
      <div className="panel">
        <h2>Security, privacy and operations evidence</h2>
        <p>
          Pass: server-side input validation; HTTP-only cookie verification; session-scoped data
          operations; human role check for clearance.
        </p>
        <p>
          Pass: sample-rule citations; exact note quotes; invented personal data; consent-based
          memory.
        </p>
        <p>Gap: production user accounts and organization permissions not built.</p>
        <p>Gap: actual US hosting region and legal retention not independently confirmed.</p>
        <p>Gap: external city, SMS and OSHA connections are Sandbox only.</p>
        <p>
          Gap: automated deadline escalation and full production security penetration testing not
          built.
        </p>
        <p>
          Logged-out browser feature checks:{" "}
          {verifiedFeatures.length ? verifiedFeatures.join(", ") : "Not yet run"}.
        </p>
      </div>
      <Activity />
    </DemoShell>
  );
}
