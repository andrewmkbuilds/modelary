import FeatureShell from "@/components/home/features/FeatureShell";

const stats = [
  ["Total models", "142"],
  ["Purchase spending", "AED 38,240"],
  ["Estimated value", "AED 61,480"],
];

const breakdown = [
  { label: "Diecast cars", value: "68", width: "84%" },
  { label: "Aircraft", value: "31", width: "48%" },
  { label: "Model kits", value: "24", width: "38%" },
];

export default function StatsCard({ className }) {
  return (
    <FeatureShell
      index="04"
      title="Collection Statistics"
      copy="Understand your collection at a glance, from category breakdown to recorded spending."
      className={className}
      tone="ice"
    >
      <div className="grid grid-cols-3 gap-2">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-navy/10 bg-white/80 px-2.5 py-2.5">
            <p className="font-mono text-[8.5px] uppercase leading-tight tracking-[0.1em] text-slateink">
              {label}
            </p>
            <p className="mt-1.5 font-display text-[15px] font-semibold tracking-[-0.02em] text-navy">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-navy/10 bg-white/80 p-3">
        <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-slateink">
          By category
        </p>
        <div className="mt-2.5 space-y-2">
          {breakdown.map((row) => (
            <div key={row.label}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-navy">{row.label}</span>
                <span className="font-mono text-[9px] text-slateink">{row.value}</span>
              </div>
              <div className="mt-1 h-[4px] w-full rounded-full bg-navy/10">
                <div
                  className="h-full rounded-full bg-navy transition-all duration-700"
                  style={{ width: row.width }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-2.5 text-[11px] leading-[1.5] text-slateink">
        Estimated values are based on your own records, not market prices.
      </p>
    </FeatureShell>
  );
}