import type { ReactNode } from "react";

export function SlideTitle({
  kicker,
  title,
  sub,
}: {
  kicker?: string;
  title: ReactNode;
  sub?: ReactNode;
}) {
  return (
    <div className="mb-5 md:mb-8">
      {kicker && (
        <div className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent-cyan md:text-sm">
          {kicker}
        </div>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {sub && (
        <p className="mt-2 max-w-4xl text-base leading-relaxed text-muted md:mt-3 md:text-xl">
          {sub}
        </p>
      )}
    </div>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`glass-panel rounded-2xl p-4 backdrop-blur md:p-6 ${className}`}>
      {children}
    </div>
  );
}

export function PropertyCard({
  icon,
  title,
  desc,
}: {
  icon?: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="glass-panel rounded-2xl p-4 backdrop-blur md:p-6">
      {icon && <div className="text-2xl md:text-3xl">{icon}</div>}
      <div className="mt-2 text-lg font-semibold text-heading md:text-xl">{title}</div>
      {desc && (
        <p className="mt-1.5 text-sm leading-relaxed text-muted md:text-base">{desc}</p>
      )}
    </div>
  );
}

export function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass-panel rounded-2xl p-4 text-center backdrop-blur md:p-6">
      <div className="grad-text text-3xl font-bold md:text-4xl">{value}</div>
      <div className="mt-1.5 text-xs font-semibold uppercase tracking-widest text-muted md:text-sm">
        {label}
      </div>
    </div>
  );
}

export function FactChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-panel rounded-2xl px-4 py-3 backdrop-blur md:px-6 md:py-4">
      <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold text-heading md:text-xl">{value}</div>
    </div>
  );
}

export function LinkPill({
  href,
  children,
  small = false,
}: {
  href: string;
  children: ReactNode;
  small?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`tint-indigo inline-flex items-center gap-1.5 rounded-full border text-accent-indigo transition ${
        small ? "px-3 py-1 text-sm" : "px-3 py-1 text-sm md:px-4 md:py-1.5 md:text-base"
      }`}
    >
      {children}
      <span>↗</span>
    </a>
  );
}

export function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-base leading-relaxed text-body md:text-lg">
      <span className="mt-[0.5rem] size-2 shrink-0 rounded-full bg-accent-cyan md:mt-[0.55rem]" />
      <span>{children}</span>
    </li>
  );
}

export function DataTable({
  head,
  rows,
  className = "",
  dense = false,
}: {
  head: string[];
  rows: ReactNode[][];
  className?: string;
  dense?: boolean;
}) {
  const pad = dense ? "px-3 py-2 md:px-4 md:py-2.5" : "px-3 py-2.5 md:px-5 md:py-3.5";
  return (
    <div
      data-hscroll
      className={`overflow-x-auto rounded-2xl border border-hairline ${className}`}
    >
      <table
        className={`w-full min-w-[36rem] text-left ${
          dense ? "text-sm md:text-base" : "text-sm md:text-lg"
        }`}
      >
        <thead>
          <tr className="table-head">
            {head.map((h) => (
              <th key={h} className={`${pad} font-semibold`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 ? "bg-surface-weak" : "bg-surface-strong"}>
              {r.map((c, j) => (
                <td
                  key={j}
                  className={`${pad} align-top ${j === 0 ? "font-semibold text-heading" : "text-body"}`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TrilemmaTriangle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 400" className={`text-heading ${className}`}>
      <defs>
        <linearGradient id="tri" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#627eea" />
          <stop offset="100%" stopColor="#c026d3" />
        </linearGradient>
      </defs>
      <polygon
        points="260,60 80,340 440,340"
        fill="rgba(98,126,234,0.08)"
        stroke="url(#tri)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="260" cy="60" r="7" fill="#22d3ee" />
      <circle cx="80" cy="340" r="7" fill="#627eea" />
      <circle cx="440" cy="340" r="7" fill="#c026d3" />
      <text x="260" y="34" textAnchor="middle" fill="currentColor" fontSize="22" fontWeight="700">
        Scalability
      </text>
      <text x="85" y="378" textAnchor="middle" fill="currentColor" fontSize="22" fontWeight="700">
        Security
      </text>
      <text x="428" y="378" textAnchor="middle" fill="currentColor" fontSize="22" fontWeight="700">
        Decentralization
      </text>
    </svg>
  );
}
