
import Link from "next/link";

export type NavItem = { href: string; label: string };

export function Shell({
  children,
  title,
  subtitle,
  nav,
  portalName,
  active,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  nav: NavItem[];
  portalName: string;
  active: string;
}) {
  return (
    <div className="page">
      <aside className="sidebar">
        <div className="brand">
          <img className="logo" src="/logo.png" alt="SAILLIO" />
          <div>
            <h1>SAILLIO</h1>
            <p>{portalName}</p>
          </div>
        </div>
        <nav className="nav">
          {nav.map((item) => (
            <Link key={item.href} className={active === item.href ? "active" : ""} href={item.href}>{item.label}</Link>
          ))}
        </nav>
      </aside>
      <main className="main">
        <div className="topbar">
          <div className="title">
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
          <div className="badge">مستقل على Subdomain منفصل</div>
        </div>
        {children}
      </main>
    </div>
  );
}

export function StatCard({ label, value }: { label: string; value: string }) {
  return <div className="card"><small>{label}</small><strong>{value}</strong></div>;
}

export function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="card section">
      <table className="table">
        <thead><tr>{headers.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((row, i) => <tr key={i}>{row.map((c, j) => <td key={j}>{j === row.length - 1 ? <span className="status">{c}</span> : c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
