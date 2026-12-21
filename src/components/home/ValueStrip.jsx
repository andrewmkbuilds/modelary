import { Library, FileText, Search, Sparkles } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SpotlightCard from "@/components/site/SpotlightCard";

const items = [
  {
    icon: Library,
    title: "Your Collection, Organised",
    copy: "Every model in one library, not scattered across notes and photo rolls.",
  },
  {
    icon: FileText,
    title: "Every Model, Documented",
    copy: "Manufacturer, scale, product code, edition and condition, recorded properly.",
  },
  {
    icon: Search,
    title: "Never Lose Track",
    copy: "Find any model in seconds, and know what you paid and when.",
  },
  {
    icon: Sparkles,
    title: "Built for Collectors",
    copy: "Fields and views shaped around scale models, not generic inventory.",
  },
];

export default function ValueStrip() {
  return (
    <section className="relative border-b border-hairline bg-white">
      <div className="shell grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.07} className="h-full">
            <SpotlightCard className="group relative flex h-full flex-col rounded-[20px] border border-hairline bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-navy/15 hover:shadow-card">
              <span className="absolute right-5 top-5 font-mono text-[10px] tracking-[0.18em] text-slateink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-ice/70 text-navy transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-tangerine">
                <item.icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </span>
              <h3 className="mt-4 font-display text-[16px] font-bold tracking-[-0.02em] text-navy">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-slateink">{item.copy}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}