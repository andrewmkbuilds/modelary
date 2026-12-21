import { Search, SlidersHorizontal, ArrowDownWideNarrow } from "lucide-react";
import FeatureShell from "@/components/home/features/FeatureShell";

const filters = ["Category", "Manufacturer", "Scale", "Condition", "Purchase year"];

export default function SearchCard({ className }) {
  return (
    <FeatureShell
      index="06"
      title="Find Anything"
      copy="Search and filter your collection by name, manufacturer, product code, scale or tag."
      className={className}
    >
      <div className="flex items-center gap-2 rounded-xl border border-hairline bg-studio/60 px-3 py-2.5">
        <Search className="h-3.5 w-3.5 text-slateink" />
        <span className="text-[13px] text-navy">Schuco 911</span>
        <span className="ml-0.5 h-3.5 w-[1.5px] animate-pulse bg-navy/50" />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {filters.map((filter) => (
          <span
            key={filter}
            className="inline-flex items-center gap-1 rounded-full border border-hairline bg-white px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-slateink transition-colors group-hover:border-navy/20"
          >
            {filter}
          </span>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl border border-hairline bg-white px-3 py-2">
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-navy">
          <ArrowDownWideNarrow className="h-3 w-3 text-slateink" />
          Recently added
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-slateink">
          <SlidersHorizontal className="h-3 w-3" />
          Filters
        </span>
      </div>
      <p className="mt-2.5 text-[11px] leading-[1.5] text-slateink">
        4 of 142 models match
      </p>
    </FeatureShell>
  );
}