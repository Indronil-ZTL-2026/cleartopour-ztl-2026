import { queryOptions, useSuspenseQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { useState, useEffect, type ReactNode } from "react";
import { getDemo, demoAction } from "@/lib/demo.functions";
import {
  roles,
  milestoneSchema,
  clearance,
  STOP,
  immediateDanger,
  noteSchema,
  type Row,
} from "@/lib/domain";
import { Header, Footer, PageHeading, Score, Risk } from "./common";
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  ShieldCheck,
  Clock,
  Building2,
} from "lucide-react";
export const demoOptions = queryOptions({
  queryKey: ["demo"],
  queryFn: () => getDemo(),
  staleTime: 1000,
  refetchInterval: 3000,
});
export function useDemo() {
  const query = useSuspenseQuery(demoOptions);
  const client = useQueryClient();
  const action = useServerFn(demoAction);
  const mutation = useMutation({
    mutationFn: action,
    onSuccess: () => client.invalidateQueries({ queryKey: ["demo"] }),
  });
  return { ...query, mutation };
}
export function Feedback({ mutation }: { mutation: ReturnType<typeof useDemo>["mutation"] }) {
  return (
    <>
      {mutation.isPending && (
        <div className="notice" role="status">
          Checking recorded evidence… AI calls may take longer. Please keep this page open.
        </div>
      )}
      {mutation.error && (
        <div className="notice danger-notice" role="alert">
          {mutation.error instanceof Error
            ? mutation.error.message
            : "This action could not finish. Your input is preserved."}
        </div>
      )}
      {mutation.data && (
        <div className="notice" role="status">
          {mutation.data.message}
        </div>
      )}
    </>
  );
}
export function DemoShell({ children }: { children: ReactNode }) {
  const { data, mutation } = useDemo();
  const [tour, setTour] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  useEffect(() => setTour(!data.active), [data.active]);
  return (
    <>
      <Header />
      <main className="page-content">
        {hydrated && (
          <span data-testid="demo-ready" className="muted-label">
            DEMO CONTROLS READY
          </span>
        )}
        <div className="notice">
          SANDBOX · Monday, Jan 4, 2027 · 8:00 AM Central · Invented records. Demo roles are
          switched, not real accounts.
        </div>
        <div className="toolbar">
          <div className="role-menu">
            {roles.map((role) => (
              <button
                key={role}
                className={data.role === role ? "active" : ""}
                onClick={() => mutation.mutate({ data: { action: "role", role } })}
              >
                {role}
              </button>
            ))}
          </div>
          <button
            className="btn btn-outline btn-small"
            onClick={() => mutation.mutate({ data: { action: "reset" } })}
          >
            <RefreshCw size={13} />
            Reset demo data
          </button>
        </div>
        <Feedback mutation={mutation} />
        {tour && (
          <div className="notice">
            1. Run MS-103 check → 2. Fix the two gaps → 3. Switch to Safety manager and sign off.{" "}
            <button onClick={() => setTour(false)}>Skip tour</button>
          </div>
        )}
        <nav className="app-nav">
          {(
            [
              { to: "/app", label: "Control tower" },
              { to: "/app/crew", label: "Crew view" },
              { to: "/app/note-reader", label: "Site note reader" },
              { to: "/app/permits/PT-205", label: "Permits" },
              { to: "/app/inspections/IN-307", label: "Inspections" },
              { to: "/app/deadlines", label: "Deadlines" },
              { to: "/app/ask", label: "Ask a rule" },
              { to: "/admin", label: "Admin" },
              { to: "/audit", label: "Audit" },
            ] as const
          ).map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </nav>
        {children}
      </main>
      <Footer />
    </>
  );
}
export function Overview() {
  const { data } = useDemo();
  const milestones = data.records["milestones"] ?? [];
  return (
    <DemoShell>
      <PageHeading
        eyebrow="YOUR JOBSITE CONTROL TOWER"
        title="Good morning, Luis."
        description="Three sites. One place to know what can start—and what needs your attention."
      />
      <div className="grid-2">
        <div className="panel metric">
          <strong>{milestones.filter((r) => r.data["status"] === "Blocked").length}</strong>
          <p>Milestones need attention</p>
        </div>
        <div className="panel metric">
          <strong>3</strong>
          <p>Active Houston projects</p>
        </div>
      </div>
      <div className="panel">
        <h2>Today’s priorities</h2>
        {[...milestones]
          .sort((a, b) => Number(a.data["score"]) - Number(b.data["score"]))
          .map((r) => (
            <Link
              className="milestone-row"
              key={r.record_id}
              to="/app/milestones/$id"
              params={{ id: r.record_id }}
            >
              <div>
                <span className="muted-label">
                  {String(r.data["project"])} · {r.record_id}
                </span>
                <h3>{String(r.data["name"])}</h3>
                <p>
                  {String(r.data["status"])} · Planned {String(r.data["planned_date"])}
                </p>
                {Array.isArray(r.data["blockers"]) && r.data["blockers"].length > 0 && (
                  <p className="high">{r.data["blockers"].join(" · ")}</p>
                )}
              </div>
              <div>
                <strong>{String(r.data["score"])}/100</strong>
                <br />
                <Risk score={Number(r.data["score"])} />
              </div>
            </Link>
          ))}
      </div>
      <div className="grid-2">
        {["Bayou Row Homes", "Heights Clinic", "Eastside Warehouse"].map((p) => {
          const rows = milestones.filter((r) => r.data["project"] === p);
          return (
            <div className="panel" key={p}>
              <Building2 size={22} />
              <h3>{p}</h3>
              <p>
                {rows.filter((r) => r.data["status"] === "Done").length}/{rows.length} milestones
                done
              </p>
            </div>
          );
        })}
      </div>
    </DemoShell>
  );
}
export function MilestoneDetail({ id }: { id: string }) {
  const { data, mutation } = useDemo();
  const row = data.records["milestones"]?.find((r) => r.record_id === id);
  if (!row)
    return (
      <DemoShell>
        <h1>Milestone not found</h1>
        <Link to="/app">Back to control tower</Link>
      </DemoShell>
    );
  const m = milestoneSchema.parse(row.data);
  const c = clearance(m);
  return (
    <DemoShell>
      <PageHeading
        eyebrow={`${m.project.toUpperCase()} · ${id}`}
        title={m.name}
        description={`${m.subcontractor} · Planned ${m.planned_date}`}
      />
      <div className="grid-2">
        <div className="panel">
          <div className="detail-score">
            <Score value={m.score} />
            <div>
              <Risk score={m.score} />
              <h2 style={{ marginTop: 12 }}>{m.status}</h2>
              <p>{c.reason}</p>
            </div>
          </div>
          {m.danger && <div className="notice danger-notice">{STOP}</div>}
          <button
            className="btn"
            disabled={mutation.isPending}
            onClick={() => mutation.mutate({ data: { action: "check", id } })}
          >
            Run clear-to-start check <ArrowRight size={17} />
          </button>
          <div className="rule-label">
            Clearance Agent · Rule-based · R1, R2, R5, R9, R10
            <br />
            Sample guide, confirm with OSHA and your city.
          </div>
          <Feedback mutation={mutation} />
        </div>
        <div className="panel">
          <h2>Evidence checklist</h2>
          {[
            ["Permit active", m.permit, 25, "R1"],
            [
              m.inspection_needed
                ? "Required inspection passed"
                : "No inspection needed: site mobilization only",
              m.inspection || !m.inspection_needed,
              25,
              "R2",
            ],
            ["Safety checks complete", m.safety, 20, "R5"],
            ["COI & signed contract current", m.documents, 20, "R9"],
            ["Crew training recorded", m.training, 10, "R9"],
          ].map(([title, ok, pts, rule]) => (
            <div className="checkline" key={String(title)}>
              <span style={{ display: "flex", gap: 9, alignItems: "center" }}>
                {ok ? (
                  <CheckCircle2 className="low" size={17} />
                ) : (
                  <AlertTriangle className="high" size={17} />
                )}
                <span>
                  {String(title)}
                  <small className="rule-label" style={{ display: "block", marginTop: 3 }}>
                    {String(rule)}
                  </small>
                </span>
              </span>
              <strong>
                {ok ? Number(pts) : 0}/{String(pts)}
              </strong>
            </div>
          ))}
        </div>
      </div>
      <div className="panel">
        <h2>{c.gaps.length ? "Fix the gaps" : "Human sign-off"}</h2>
        {c.gaps.map((g) => (
          <p key={g} className="high">
            {g}
          </p>
        ))}
        <p>{m.evidence}</p>
        <div className="toolbar">
          {!m.documents && (
            <button
              className="btn"
              disabled={mutation.isPending}
              onClick={() => mutation.mutate({ data: { action: "coi", id } })}
            >
              Attach renewed COI
            </button>
          )}
          {!m.inspection && m.inspection_needed && (
            <button
              className="btn btn-outline"
              disabled={mutation.isPending}
              onClick={() => mutation.mutate({ data: { action: "inspection", id } })}
            >
              Record inspection passed (Sandbox city)
            </button>
          )}
          {c.gaps.length === 0 && m.status !== "Cleared to start" && (
            <button
              className="btn"
              disabled={mutation.isPending || data.role !== "Safety manager"}
              onClick={() => mutation.mutate({ data: { action: "signoff", id } })}
            >
              <ShieldCheck size={17} />
              Sign off and clear
            </button>
          )}
          <Link className="btn btn-outline" to="/app/crew">
            See Carlos’s crew view <ArrowRight size={16} />
          </Link>
        </div>
        {c.gaps.length === 0 && data.role !== "Safety manager" && (
          <p>Switch to Safety manager to give the final approval. Admin cannot clear.</p>
        )}
      </div>
    </DemoShell>
  );
}
export function Crew() {
  const { data } = useDemo();
  const [es, setEs] = useState(false);
  const r = data.records["milestones"]?.find((r) => r.record_id === "MS-103");
  const status = String(r?.data["status"] ?? "Blocked");
  return (
    <DemoShell>
      <PageHeading
        eyebrow="CARLOS VEGA · GULF COAST CONCRETE"
        title={es ? "¿Puede empezar mi cuadrilla?" : "Can my crew start?"}
      />
      <button className="btn btn-outline btn-small" onClick={() => setEs(!es)}>
        English / Español
      </button>
      <div className="panel" style={{ marginTop: 20 }}>
        <h2>Foundation pour · Block C</h2>
        <div className={`notice ${status === "Blocked" ? "danger-notice" : ""}`}>
          <h2>
            {status === "Cleared to start"
              ? es
                ? "Puede empezar"
                : "You are clear to start"
              : status === "Ready for sign-off"
                ? es
                  ? "Esperando la aprobación de seguridad"
                  : "Waiting for safety sign-off"
                : es
                  ? "No empiece todavía"
                  : "Do not start yet"}
          </h2>
        </div>
        <p>MS-103 · {status} · Updates from the current private demo every 3 seconds.</p>
        <p>Only recorded clearance—not a declaration that the site is safe.</p>
      </div>
    </DemoShell>
  );
}
export function NoteReader() {
  const { data, mutation } = useDemo();
  const [text, setText] = useState("");
  const [parsed, setParsed] = useState<ReturnType<typeof noteSchema.parse> | null>(null);
  useEffect(() => {
    if (mutation.data?.result) {
      try {
        setParsed(noteSchema.parse(JSON.parse(mutation.data.result)));
      } catch {
        setParsed(null);
      }
    }
  }, [mutation.data]);
  return (
    <DemoShell>
      <PageHeading
        eyebrow="SITE NOTE AGENT"
        title="Read between the site notes."
        description="Exact words. Matching rules. No invented details."
      />
      {immediateDanger(text) && (
        <div className="notice danger-notice">
          <strong>{STOP}</strong>
        </div>
      )}
      <div className="panel">
        <div className="toolbar">
          {(data.records["settings_and_leads"] ?? [])
            .filter((r) => r.data["type"] === "note")
            .map((r) => (
              <button
                className="btn btn-outline btn-small"
                key={r.record_id}
                onClick={() => {
                  setText(String(r.data["text"]));
                  setParsed(null);
                }}
              >
                Sample note {r.record_id.replace("NOTE-", "")}
              </button>
            ))}
        </div>
        <label htmlFor="note">Daily site note (3,000 characters maximum)</label>
        <textarea
          id="note"
          className="field"
          rows={6}
          maxLength={3000}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="btn"
          disabled={mutation.isPending || !text.trim()}
          onClick={() => mutation.mutate({ data: { action: "note", text } })}
        >
          Read note
        </button>
        <Feedback mutation={mutation} />
      </div>
      {parsed && (
        <>
          <div className="panel">
            <h2>Recorded hazards</h2>
            <p>People at risk: {parsed.people_at_risk}</p>
            <p>{parsed.note_summary}</p>
          </div>
          {parsed.hazards.map((h, i) => (
            <div className="panel" key={i}>
              <span className="badge high">{h.rule_id}</span>
              <h3>{h.fact}</h3>
              <blockquote>“{h.quote}”</blockquote>
              <div className="rule-label">
                AI suggestion · Exact quote verified against note · Sample guide, confirm with OSHA
                and your city.
              </div>
            </div>
          ))}
          <DecisionControls rows={data.records["ai_decisions"] ?? []} />
        </>
      )}
    </DemoShell>
  );
}
export function DecisionControls({ rows }: { rows: Row[] }) {
  const { mutation, data } = useDemo();
  const r = [...rows].reverse().find((r) => r.data["status"] === "Pending");
  const [text, setText] = useState("");
  if (!r) return null;
  return (
    <div className="panel">
      <h3>Human review · {String(r.data["rule_id"])}</h3>
      <p>{String(r.data["reason"])}</p>
      <textarea
        aria-label="Edit suggestion"
        className="field"
        placeholder="Edit the suggestion before saving"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="toolbar">
        <button
          className="btn btn-small"
          disabled={data.role !== "Safety manager" || mutation.isPending}
          onClick={() => mutation.mutate({ data: { action: "approve", id: r.record_id } })}
        >
          Approve
        </button>
        <button
          className="btn btn-outline btn-small"
          disabled={!text || mutation.isPending}
          onClick={() => mutation.mutate({ data: { action: "edit", id: r.record_id, text } })}
        >
          Edit
        </button>
        <button
          className="btn btn-outline btn-small"
          onClick={() => mutation.mutate({ data: { action: "reject", id: r.record_id } })}
        >
          Reject
        </button>
      </div>
      <Feedback mutation={mutation} />
    </div>
  );
}
export function Permit() {
  const { mutation, data } = useDemo();
  return (
    <DemoShell>
      <PageHeading
        eyebrow="PT-205 · HOUSTON · SANDBOX"
        title="Electrical permit"
        description="Issued July 12, 2026 · Work not started · Model-code expiry January 8, 2027"
      />
      <div className="panel">
        <h2>Stay ahead of permit expiry.</h2>
        <p>R1 · IBC 105.5 · 180 days after issue. Confirm the city-specific period.</p>
        <div className="toolbar">
          <button
            className="btn"
            disabled={mutation.isPending}
            onClick={() => mutation.mutate({ data: { action: "permit", id: "PT-205" } })}
          >
            Check permit
          </button>
        </div>
        <Feedback mutation={mutation} />
        {mutation.data?.result && <div className="result">{mutation.data.result}</div>}
        <p className="rule-label">Sample guide, confirm with OSHA and your city.</p>
      </div>
      <DecisionControls rows={data.records["ai_decisions"] ?? []} />
    </DemoShell>
  );
}
export function Inspection() {
  const { mutation, data } = useDemo();
  return (
    <DemoShell>
      <PageHeading
        eyebrow="IN-307 · FRAMING INSPECTION · SANDBOX"
        title="Correct. Document. Re-inspect."
      />
      <div className="panel">
        <span className="badge high">Failed inspection</span>
        <h2 style={{ marginTop: 15 }}>North wall anchor bolts</h2>
        <blockquote>
          “Anchor bolts missing at north wall. Correct and call for re-inspection.”
        </blockquote>
        <p>Evidence: inspector photo showing missing bolts. No repair evidence attached.</p>
        <p>MS-104 is blocked. Correction task: attach repair evidence and request re-inspection.</p>
        <div className="toolbar">
          <button
            className="btn"
            disabled={mutation.isPending}
            onClick={() => mutation.mutate({ data: { action: "letter", id: "IN-307" } })}
          >
            Draft correction letter
          </button>
        </div>
        <Feedback mutation={mutation} />
        {mutation.data?.result && <div className="result">{mutation.data.result}</div>}
        <p className="rule-label">
          R2 · IBC 110.1 · Sample guide, confirm with OSHA and your city.
        </p>
      </div>
      <DecisionControls rows={data.records["ai_decisions"] ?? []} />
    </DemoShell>
  );
}
export function Deadlines() {
  const { data, mutation } = useDemo();
  const task = data.records["settings_and_leads"]?.find((r) => r.record_id === "INC-12")?.data[
    "task"
  ];
  return (
    <DemoShell>
      <PageHeading
        eyebrow="DEADLINE AGENT · RULE-BASED"
        title="The clock doesn’t wait."
        description="Most urgent first. Nothing is sent to OSHA or the city."
      />
      <div className="panel">
        <span className="badge high">
          <Clock size={12} />
          INC-12 · OSHA report
        </span>
        <h2 style={{ marginTop: 15 }}>22 hours 30 minutes left</h2>
        <p>Hospitalization: Monday Jan 4, 6:30 AM CT. Due Tuesday Jan 5, 6:30 AM CT.</p>
        <p>R8 · 29 CFR 1904.39 · Owner: Dana Brooks, Safety manager</p>
        <div className="toolbar">
          <button
            className="btn"
            onClick={() => mutation.mutate({ data: { action: "report", id: "INC-12" } })}
          >
            Open report task
          </button>
        </div>
        {task === true && (
          <div className="notice">
            Report task created · Owner: Dana Brooks · Waiting for approval
          </div>
        )}
        <Feedback mutation={mutation} />
        {mutation.data?.result && <p className="result">{mutation.data.result}</p>}
      </div>
      <DecisionControls rows={data.records["ai_decisions"] ?? []} />
      <div className="panel">
        <h2>Permit PT-205 · 4 days left</h2>
        <Link className="btn btn-outline" to="/app/permits/PT-205">
          Review permit
        </Link>
        <p className="rule-label">Sample guide, confirm with OSHA and your city.</p>
      </div>
    </DemoShell>
  );
}
export function Ask() {
  const { mutation, data } = useDemo();
  const [text, setText] = useState("");
  return (
    <DemoShell>
      <PageHeading eyebrow="ANSWERS WITH A SOURCE" title="Ask the rule. Get the reference." />
      <div className="panel">
        <button
          className="btn btn-outline"
          onClick={() => {
            setText("When does a trench need protection?");
            mutation.mutate({
              data: { action: "ask", text: "When does a trench need protection?" },
            });
          }}
        >
          When does a trench need protection?
        </button>
        <label htmlFor="question" style={{ display: "block", marginTop: 20 }}>
          Your question
        </label>
        <input
          id="question"
          className="field"
          value={text}
          maxLength={3000}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn" onClick={() => mutation.mutate({ data: { action: "ask", text } })}>
          Ask a question
        </button>
        <Feedback mutation={mutation} />
        {mutation.data?.result && <div className="result">{mutation.data.result}</div>}
        <p className="rule-label">Sample guide, confirm with OSHA and your city.</p>
      </div>
      <div className="panel">
        <h2>Memory, only with your consent.</h2>
        <p>
          Save Houston paperwork preferences and phrases for 90 days. Nothing is remembered
          automatically.
        </p>
        <div className="toolbar">
          <button
            className="btn btn-outline btn-small"
            onClick={() => mutation.mutate({ data: { action: "memory", text } })}
          >
            Consent and save phrase
          </button>
          <button
            className="btn btn-outline btn-small"
            onClick={() => mutation.mutate({ data: { action: "forget" } })}
          >
            Delete my memory
          </button>
        </div>
        <details>
          <summary>See what AI remembers</summary>
          {data.records["settings_and_leads"]
            ?.filter((r) => r.record_id === "MEMORY")
            .map((r) => (
              <p key={r.record_id}>
                {String(r.data["text"])} · Expires {String(r.data["expires"])}
              </p>
            )) ?? "No memory saved."}
        </details>
      </div>
    </DemoShell>
  );
}
export function DemoEntry({ admin = false }: { admin?: boolean }) {
  const { mutation } = useDemo();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return (
    <>
      <Header />
      <main className="page-content">
        <PageHeading
          eyebrow="NO SIGNUP. NO REAL-WORLD ACTIONS."
          title={
            admin
              ? "The operations desk, without the paperwork."
              : "Take a pre-pour check for a test drive."
          }
          description="Start your own private copy of 3 Houston projects. All people and records are invented."
        />
        <div className="panel">
          <ol>
            <li>Check MS-103 and find its two gaps.</li>
            <li>Renew the COI and pass the Sandbox inspection.</li>
            <li>Switch to Safety manager, sign off, then open the crew view.</li>
          </ol>
          <div className="toolbar">
            {hydrated && (
              <span data-testid="demo-ready" className="muted-label">
                DEMO CONTROLS READY
              </span>
            )}
            <button
              className="btn"
              disabled={mutation.isPending}
              onClick={() =>
                mutation.mutate({
                  data: { action: "begin", role: admin ? "Admin" : "Superintendent" },
                })
              }
            >
              Start {admin ? "admin" : "user"} demo <ArrowRight size={17} />
            </button>
          </div>
          <Feedback mutation={mutation} />
          {mutation.data && (
            <Link className="btn" to={admin ? "/admin" : "/app"}>
              Open {admin ? "Admin overview" : "Control tower"} <ArrowRight size={16} />
            </Link>
          )}
          <Link className="btn btn-outline" to={admin ? "/admin" : "/app"}>
            Skip tour
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
