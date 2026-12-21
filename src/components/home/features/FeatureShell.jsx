import { cn } from "@/lib/utils";
import Reveal from "@/components/site/Reveal";
import SpotlightCard from "@/components/site/SpotlightCard";

export default function FeatureShell({ index, title, copy, className, tone = "white", children }) {
  return (
    <Reveal className={className}>
      <SpotlightCard
        as="article"
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-hairline p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-navy/15 hover:shadow-lift sm:p-7",
          tone === "ice" ? "bg-ice/40" : "bg-white"
        )}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-[0.2em] text-slateink">{index}</span>
          <span className="h-[7px] w-[7px] rounded-full bg-hairline transition-all duration-500 group-hover:scale-125 group-hover:bg-tangerine" />
        </div>
        <h3 className="mt-4 font-display text-[21px] font-bold tracking-[-0.025em] text-navy">
          {title}
        </h3>
        <p className="mt-2 max-w-[36ch] text-[14.5px] leading-[1.6] text-slateink">{copy}</p>
        <div className="mt-6 flex-1">{children}</div>
      </SpotlightCard>
    </Reveal>
  );
}