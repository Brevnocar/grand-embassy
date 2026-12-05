import { STATS } from '../../data/content';

export default function StatGrid() {
  return (
    <div className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
      {STATS.map((stat) => (
        <div key={stat.label} className="bg-paper p-5 sm:p-6 lg:p-7">
          <p className="display text-[clamp(1.9rem,3.6vw,3rem)] leading-none text-burgundy">
            {stat.value}
          </p>
          <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-ink">
            {stat.label}
          </p>
          <p className="mt-1.5 text-[0.72rem] leading-snug text-muted">{stat.note}</p>
        </div>
      ))}
    </div>
  );
}
