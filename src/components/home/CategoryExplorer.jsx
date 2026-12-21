import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { media } from "@/lib/media";
import { cn } from "@/lib/utils";

const categories = [
  {
    name: "Diecast Cars",
    scales: "1:18 · 1:24 · 1:43",
    img: media.diecast,
    copy: "Product code, edition, colour and box condition, kept with every car.",
    fields: ["Manufacturer", "Product code", "Edition", "Condition"],
  },
  {
    name: "Aircraft",
    scales: "1:72 · 1:144 · 1:200",
    img: media.aircraft,
    copy: "Livery, markings, kit maker and scale recorded in one record.",
    fields: ["Kit maker", "Livery", "Scale", "Markings"],
  },
  {
    name: "Motorcycles",
    scales: "1:12 · 1:18",
    img: media.motorcycle,
    copy: "Race bikes and classics, with purchase details and notes attached.",
    fields: ["Manufacturer", "Model year", "Scale", "Condition"],
  },
  {
    name: "Ships",
    scales: "1:350 · 1:700",
    img: media.ship,
    copy: "Fleet records with class, hull number and display notes.",
    fields: ["Class", "Hull number", "Scale", "Condition"],
  },
  {
    name: "Military Models",
    scales: "1:35 · 1:48",
    img: media.military,
    copy: "Vehicles and dioramas, with paints, markings and build status.",
    fields: ["Vehicle", "Markings", "Scale", "Build status"],
  },
  {
    name: "Model Trains",
    scales: "HO · N · OO",
    img: media.train,
    copy: "Locomotives and rolling stock by gauge, era and road name.",
    fields: ["Gauge", "Era", "Road name", "Condition"],
  },
  {
    name: "Plastic Model Kits",
    scales: "1:24 · 1:48",
    img: media.plastic,
    copy: "Kits with progress photographs, paints and completion dates.",
    fields: ["Kit maker", "Kit number", "Progress", "Paints"],
  },
  {
    name: "More Collectibles",
    scales: "Mixed scales",
    img: media.more,
    copy: "Anything else you collect, catalogued the same careful way.",
    fields: ["Category", "Scale", "Condition", "Notes"],
  },
];

export default function CategoryExplorer() {
  const [active, setActive] = useState(0);
  const current = categories[active];

  return (
    <section
      id="categories"
      className="relative scroll-mt-24 overflow-hidden bg-studio py-20 sm:py-28"
    >
      <div className="shell">
        <Reveal className="max-w-[44rem]">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-navy/25" />
            Built for every collector
          </p>
          <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-navy">
            Whatever You Collect, It Belongs Here.
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.65] text-slateink">
            Pick a category to see the kind of details Modelary keeps for it.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] border border-hairline bg-navy shadow-lift">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.name}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.img}
                    alt={`${current.name} collectibles`}
                    fittingType="fill"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ice/85">
                      {current.scales}
                    </p>
                    <h3 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.3rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white">
                      {current.name}
                    </h3>
                    <p className="mt-2 max-w-[42ch] text-[14px] leading-[1.6] text-white/75">
                      {current.copy}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-slateink">
                Tracked fields
              </span>
              {current.fields.map((field) => (
                <span
                  key={field}
                  className="rounded-full border border-hairline bg-white px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-navy"
                >
                  {field}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {categories.map((category, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={category.name}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className={cn(
                      "group flex items-center justify-between gap-3 rounded-[14px] border px-4 py-3.5 text-left transition-all duration-300",
                      isActive
                        ? "border-navy bg-navy text-white shadow-[0_16px_34px_-22px_rgba(18,35,74,0.9)]"
                        : "border-hairline bg-white text-navy hover:-translate-y-0.5 hover:border-navy/20 hover:shadow-card"
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-display text-[14.5px] font-bold tracking-[-0.015em]">
                        {category.name}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block truncate font-mono text-[9px] uppercase tracking-[0.1em]",
                          isActive ? "text-ice/80" : "text-slateink"
                        )}
                      >
                        {category.scales}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[10px] font-mono transition-colors",
                        isActive
                          ? "border-tangerine bg-tangerine text-navy"
                          : "border-hairline text-slateink group-hover:border-navy/20 group-hover:text-navy"
                      )}
                    >
                      {isActive ? <Check className="h-3.5 w-3.5" /> : String(i + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}