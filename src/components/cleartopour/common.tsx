import { Link } from "@tanstack/react-router";
import { ShieldCheck, ArrowUpRight, HardHat, ArrowRight } from "lucide-react";
export function Brand() {
  return (
    <Link to="/" className="brand">
      <span className="brand-icon">
        <ShieldCheck size={23} />
      </span>
      ClearToPour<span className="brand-dot">.</span>
    </Link>
  );
}
export function Header() {
  return (
    <header className="site-header">
      <Brand />
      <nav>
        <Link to="/features">The platform</Link>
        <Link to="/architecture">How it works</Link>
        <Link to="/security">Built for trust</Link>
      </nav>
      <Link to="/demo-user" className="btn btn-small">
        Try the demo <ArrowUpRight size={16} />
      </Link>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <Brand />
      <p>Better checks. Fewer surprises. Keep the job moving.</p>
      <div>
        {(
          [
            "features",
            "app",
            "demo-user",
            "demo-admin",
            "admin",
            "data",
            "security",
            "architecture",
            "presentation",
            "pitchdeck",
            "audit",
            "launch",
            "docs",
            "docs/prompt",
          ] as const
        ).map((p) => (
          <Link key={p} to={`/${p}`}>
            {p.replaceAll("-", " ").replace("docs/prompt", "Original brief")}
          </Link>
        ))}
      </div>
      <small>
        © 2027 ClearToPour · A working sandbox. Sample guide, confirm with OSHA and your city.
      </small>
    </footer>
  );
}
export function Score({ value = 55 }: { value?: number }) {
  return (
    <div
      className={`score-ring ${value < 60 ? "high" : value < 85 ? "medium" : "low"}`}
      style={{ "--score": `${value}%` } as React.CSSProperties}
    >
      <div>
        <strong>{value}</strong>
        <span>OUT OF 100</span>
      </div>
    </div>
  );
}
export function Risk({ score }: { score: number }) {
  return (
    <span className={`badge ${score < 60 ? "high" : score < 85 ? "medium" : "low"}`}>
      {score < 60 ? "High" : score < 85 ? "Medium" : "Low"} risk
    </span>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="page-heading">
      <span className="eyebrow">
        <HardHat size={15} />
        {eyebrow}
      </span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}
export { ArrowRight };
