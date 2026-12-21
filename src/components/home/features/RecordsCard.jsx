import { Image } from "@/components/ui/image";
import FeatureShell from "@/components/home/features/FeatureShell";
import { media } from "@/lib/media";

const rows = [
  ["Manufacturer", "Schuco"],
  ["Product code", "450039800"],
  ["Scale", "1:18"],
  ["Edition", "Limited · 1 of 999"],
  ["Condition", "Mint · boxed"],
];

export default function RecordsCard({ className }) {
  return (
    <FeatureShell
      index="02"
      title="Detailed Model Records"
      copy="Keep track of the information that matters, from product code to purchase details."
      className={className}
      tone="ice"
    >
      <div className="relative mb-3 aspect-[16/7] overflow-hidden rounded-xl bg-navy">
        <Image
          src={media.macro}
          alt="Macro detail of a scale model dashboard"
          fittingType="fill"
          className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.05]"
        />
      </div>
      <dl className="divide-y divide-navy/10 rounded-xl border border-navy/10 bg-white/80">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-3 px-3 py-2">
            <dt className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-slateink">
              {label}
            </dt>
            <dd className="truncate text-[12px] font-medium text-navy">{value}</dd>
          </div>
        ))}
      </dl>
    </FeatureShell>
  );
}