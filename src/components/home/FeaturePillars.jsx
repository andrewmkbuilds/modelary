import { Library, BadgeCheck, TrendingUp, Check } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SpotlightCard from "@/components/site/SpotlightCard";

const pillars = [
  {
    number: "01",
    icon: Library,
    title: "Organise your library",
    copy: "Every model lives in one searchable library, arranged the way you think about it: by category, scale, manufacturer or product code. Switch between a photo-led grid and a compact list, then filter down to a single shelf in seconds.",
    points: [
      "Diecast, aircraft, kits, ships, trains and more",
      "Search by name, manufacturer, product code or tag",
      "Grid and list views for collections of any size",
    ],
    chips: ["Diecast", "Aircraft", "1:18", "Boxed", "2024"],
  },
  {
    number: "02",
    icon: BadgeCheck,
    title: "Track condition and provenance",
    copy: "Record condition and packaging while you remember, so you always know what you have and what shape it is in. Photographs, purchase details and notes stay attached to the model itself, not lost in a camera roll.",
    points: [
      "Condition, box and packaging on every record",
      "Purchase date, price, seller and personal notes",
      "Photographs stored with the model they belong to",
    ],
    chips: ["Mint in box", "Displayed", "Boxed", "Needs repair"],
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Manage a growing collection",
    copy: "As the shelves fill up, Modelary keeps the bigger picture in view: totals by category, recorded spending, estimated value, wishlist priorities and build logs for kits still on the bench.",
    points: [
      "Collection statistics and category breakdown",
      "Wishlist with expected prices and priorities",
      "Build logs with progress photos for model kits",
    ],
    chips: ["142 models", "9 wishlist", "AED 61,480"],
  },
];

export default function FeaturePillars() {
  return (
    <section
      id="how-modelary-helps"
      className="relative scroll-mt-24 overflow-hidden border-y border-hairline bg-white py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-lines opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div className="shell relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[36rem]">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-navy/25" />
              Why collectors use Modelary
            </p>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-navy">
              Three Things Every Collector Needs.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[32ch] text-[15px] leading-[1.65] text-slateink">
              A library that stays organised, records that hold the details, and a clear view as the
              collection grows.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.number} delay={i * 0.08} className="h-full">
              <SpotlightCard className="group flex h-full flex-col rounded-[24px] border border-hairline bg-studio p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-navy/15 hover:bg-white hover:shadow-lift sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-[13px] bg-ice text-navy transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-tangerine">
                    <pillar.icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-slateink">
                    {pillar.number}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[22px] font-bold leading-[1.15] tracking-[-0.03em] text-navy">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-slateink">{pillar.copy}</p>
                <ul className="mt-5 space-y-2.5 border-t border-hairline pt-5">
                  {pillar.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[14px] leading-[1.55] text-navy">
                      <Check className="mt-[3px] h-3.5 w-3.5 shrink-0 text-tangerine" strokeWidth={2.4} />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {pillar.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-hairline bg-white px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-slateink transition-colors duration-300 group-hover:border-navy/15"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}