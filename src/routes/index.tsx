import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  FileCheck2,
  ShieldCheck,
  ClipboardCheck,
  AlertTriangle,
  MapPin,
  ArrowUpRight,
  Truck,
  HardHat,
} from "lucide-react";
import { Header, Footer, Score } from "@/components/cleartopour/common";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ClearToPour — Know before the crew goes" },
      {
        name: "description",
        content:
          "Permits, inspections and subcontractor papers. One clear-to-start check for small contractors.",
      },
      { property: "og:title", content: "ClearToPour" },
      {
        property: "og:description",
        content: "Know you are clear before the concrete truck arrives.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
function Home() {
  const [es, setEs] = useState(false);
  const [ready, setReady] = useState(false);
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="hero-top">
              <span className="eyebrow">
                <span className="orange-dot" />
                BUILT FOR THE JOBSITE. NOT THE BACK OFFICE.
              </span>
              <button className="language" onClick={() => setEs(!es)} aria-label="Switch language">
                {es ? "EN / Español" : "EN / ES"}
              </button>
            </div>
            <h1>
              {es ? (
                "Sepa que puede empezar antes de que llegue el camión."
              ) : (
                <>
                  Know you are clear
                  <br />
                  before the{" "}
                  <span>
                    concrete
                    <br />
                    truck arrives.
                  </span>
                </>
              )}
            </h1>
            <p>
              {es
                ? "Permisos, inspecciones y documentos del subcontratista. Una revisión clara antes de empezar."
                : "Permits. Inspections. Subcontractor paperwork. One clear-to-start check, so your crew shows up to work—not to wait."}
            </p>
            <div className="hero-actions">
              <Link to="/demo-user" className="btn">
                Try as User <ArrowRight size={18} />
              </Link>
              <Link to="/demo-admin" className="btn btn-outline">
                Try as Admin <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="hero-assurances">
              <span>
                <Check size={15} /> No signup needed
              </span>
              <span>
                <Check size={15} /> Real workflow, sample data
              </span>
            </div>
            <div className="hero-bottom">
              <span className="avatar-stack">
                <i>LM</i>
                <i>CV</i>
                <i>DB</i>
              </span>
              <span>
                For the people who keep
                <br />
                <strong>the job moving.</strong>
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="blueprint" />
            <div className="check-card">
              <div className="mock-top">
                <span>
                  <span className="orange-dot" /> LIVE CLEARANCE CHECK
                </span>
                <span className="sandbox">SANDBOX</span>
              </div>
              <div className="mock-title">
                <div>
                  <span className="muted-label">BAYOU ROW HOMES · BLOCK C</span>
                  <h2>Foundation pour</h2>
                  <p>
                    MS-103 <span>·</span> Planned Thu, Jan 7
                  </p>
                </div>
                <HardHat size={28} />
              </div>
              <div className="mock-score">
                <Score value={ready ? 100 : 55} />
                <div>
                  <span className={`badge ${ready ? "low" : "high"}`}>
                    <Circle size={8} fill="currentColor" />
                    {ready ? "Ready for sign-off" : "Blocked · High risk"}
                  </span>
                  <h3>{ready ? "All records in place." : "Not clear to start."}</h3>
                  <p>
                    {ready
                      ? "A safety manager must give the final approval."
                      : "Two missing records. One costly surprise avoided."}
                  </p>
                </div>
              </div>
              <div className="mock-checks">
                {[
                  ["Permit active", "25 / 25", true],
                  ["Footing inspection passed", ready ? "25 / 25" : "0 / 25", ready],
                  ["Safety checks complete", "20 / 20", true],
                  ["COI & contract current", ready ? "20 / 20" : "0 / 20", ready],
                  ["Crew training recorded", "10 / 10", true],
                ].map(([t, s, ok]) => (
                  <div key={String(t)}>
                    {ok ? <CheckCircle2 size={17} /> : <AlertTriangle size={17} />}
                    <span>{t}</span>
                    <strong>{s}</strong>
                  </div>
                ))}
              </div>
              <div className="mock-footer">
                <span>
                  <ShieldCheck size={16} /> Evidence first. Human sign-off.
                </span>
                <button onClick={() => setReady(!ready)} aria-label="Preview resolved clearance">
                  {ready ? "Reset preview" : "See it reach 100"} <ArrowRight size={15} />
                </button>
              </div>
            </div>
            <div className="floating-note">
              <span className="note-icon">
                <Truck size={23} />
              </span>
              <div>
                <strong>A better morning starts here.</strong>
                <span>Catch the gap before the truck leaves.</span>
              </div>
              <CheckCircle2 size={21} />
            </div>
            <div className="visual-caption">
              <span className="orange-line" /> ONE CHECK. EVERYTHING THAT MATTERS.
            </div>
          </div>
        </section>
        <section className="trust-strip">
          <span>THE WHOLE PRE-START PICTURE</span>
          <div>
            <FileCheck2 />
            Permits & inspections
          </div>
          <div>
            <ShieldCheck />
            Safety & compliance
          </div>
          <div>
            <ClipboardCheck />
            Subcontractor records
          </div>
          <div>
            <HardHat />
            Human sign-off
          </div>
        </section>
        <section className="story-section">
          <div>
            <span className="eyebrow">THE PROBLEM ISN’T THE POUR.</span>
            <h2>
              It’s what you find out
              <br />
              <span>five minutes before it.</span>
            </h2>
          </div>
          <div>
            <p>
              Thursday morning. Luis orders concrete for Block C. The truck arrives. The footing
              inspection never passed—and the sub’s insurance expired last week.
            </p>
            <p className="story-emphasis">
              The truck goes back. The crew goes home.
              <br />
              The whole schedule slips.
            </p>
            <span className="muted-label">AN ILLUSTRATIVE STORY · NOT A REAL CUSTOMER</span>
          </div>
        </section>
        <section className="steps-section">
          <div className="section-top">
            <div>
              <span className="eyebrow">FROM SCATTERED RECORDS TO A CLEAR ANSWER</span>
              <h2>Three steps. No morning surprises.</h2>
            </div>
            <Link to="/docs">
              See the full workflow <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="steps-grid">
            {[
              [
                "01",
                "Bring the records together",
                "Permits, inspection results, safety checks and sub papers. All in one place.",
                FileCheck2,
              ],
              [
                "02",
                "Find what’s missing",
                "Run a check. Get a score, the gaps and the exact rules behind them.",
                ClipboardCheck,
              ],
              [
                "03",
                "Get the human green light",
                "Fix the gaps. Your safety manager signs off. The crew knows where they stand.",
                ShieldCheck,
              ],
            ].map(([num, title, text, Icon]) => {
              const I = Icon as typeof ShieldCheck;
              return (
                <article key={String(num)}>
                  <div>
                    <I size={25} />
                    <span>{String(num)}</span>
                  </div>
                  <h3>{String(title)}</h3>
                  <p>{String(text)}</p>
                </article>
              );
            })}
          </div>
        </section>
        <section className="bottom-cta">
          <div>
            <span className="eyebrow">
              <MapPin size={15} /> HOUSTON FIRST. BUILT FOR SMALL CONTRACTORS.
            </span>
            <h2>
              Less checking.
              <br />
              More building.
            </h2>
            <p>Explore a real pre-pour workflow in a few minutes.</p>
          </div>
          <Link to="/demo-user" className="btn">
            Run your first check <ArrowRight size={18} />
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
