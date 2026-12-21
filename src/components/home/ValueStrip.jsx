import { Library, FileText, Search, Sparkles } from "lucide-react";
import Reveal from "@/components/site/Reveal";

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
    <section className="border-y border-hairline bg-white">
      <div className="shell grid gap-px py-2 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal
            key={item.title}
            delay={i * 0.07}
            className="group relative px-1 py-7 lg:px-7 lg:py-9"
          >
            <span className="absolute left-0 top-7 hidden h-[calc(100%-3.5rem)] w-px bg-hairline lg:block" />
            <div className="flex items-start gap-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-ice/60 text-navy transition-colors duration-300 group-hover:bg-tangerine">
                <item.icon className="h-[17px] w-[17px]" strokeWidth={1.7} />
              </span>
              <div>
                <h3 className="font-display text-[15.5px] font-semibold tracking-[-0.015em] text-navy">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-slateink">{item.copy}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}