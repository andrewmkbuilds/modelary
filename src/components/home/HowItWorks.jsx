import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { media } from "@/lib/media";

const steps = [
  {
    number: "01",
    title: "Add Your Models",
    copy: "Enter the model details and upload photographs. Category-aware fields keep the form short and relevant.",
    visual: (
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-studio">
        <Image
          src={media.diecast}
          alt="A diecast model being catalogued"
          fittingType="fill"
          loading="lazy"
          className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <div className="absolute inset-x-2 bottom-2 rounded-lg bg-white/95 px-2.5 py-1.5 backdrop-blur">
          <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-slateink">New model</p>
          <p className="text-[10.5px] font-medium text-navy">911 Carrera RS · 1:18</p>
        </div>
      </div>
    ),
  },
  {
    number: "02",
    title: "Organise Everything",
    copy: "Sort, search and manage your entire collection with grid, list and detail views.",
    visual: (
      <div className="aspect-[4/3] rounded-xl border border-hairline bg-white p-2.5">
        <div className="flex items-center gap-1.5 rounded-lg bg-studio px-2 py-1.5">
          <span className="h-[6px] w-[6px] rounded-full border border-slateink/60" />
          <span className="text-[9px] text-slateink">Search collection</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {["Diecast", "1:18", "Boxed", "2024"].map((chip) => (
            <span
              key={chip}
              className="rounded-full bg-ice/70 px-2 py-[3px] font-mono text-[8px] uppercase tracking-[0.08em] text-navy"
            >
              {chip}
            </span>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {[media.diecast, media.train, media.motorcycle].map((src) => (
            <div key={src} className="relative aspect-square overflow-hidden rounded-md bg-studio">
              <Image src={src} alt="" fittingType="fill" loading="lazy" className="absolute inset-0 h-full w-full" />
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    number: "03",
    title: "Track Your Collection",
    copy: "View collection statistics, purchases and wishlist in one calm overview.",
    visual: (
      <div className="aspect-[4/3] rounded-xl bg-navy p-3 text-white">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/60">Total models</p>
        <p className="mt-1 font-mono text-[26px] font-semibold leading-none tracking-[-0.03em]">
          142
        </p>
        <div className="mt-3 space-y-1.5">
          {[
            ["Diecast cars", "84%"],
            ["Aircraft", "48%"],
            ["Model kits", "38%"],
          ].map(([label, width]) => (
            <div key={label}>
              <div className="flex justify-between">
                <span className="text-[8.5px] text-white/75">{label}</span>
              </div>
              <div className="mt-1 h-[3px] w-full rounded-full bg-white/15">
                <div className="h-full rounded-full bg-ice" style={{ width }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2">
          <span className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-white/60">
            Wishlist
          </span>
          <span className="text-[10px] font-medium">9 models</span>
        </div>
      </div>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 overflow-hidden border-y border-hairline bg-white py-20 sm:py-28"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[34rem]">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-navy/25" />
              How it works
            </p>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-navy">
              Your Collection, Made Simple.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[30ch] text-[15px] leading-[1.65] text-slateink">
              Three steps from a shelf full of models to a library you can actually search.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.1} className="group relative">
              {i < steps.length - 1 && (
                <span className="absolute -right-3 top-6 hidden h-px w-6 bg-hairline md:block" />
              )}
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] tracking-[0.2em] text-slateink">
                  {step.number}
                </span>
                <h3 className="font-display text-[20px] font-bold tracking-[-0.025em] text-navy">
                  {step.title}
                </h3>
              </div>
              <p className="mt-2.5 max-w-[34ch] text-[14.5px] leading-[1.65] text-slateink">
                {step.copy}
              </p>
              <div className="mt-6 transition-transform duration-500 group-hover:-translate-y-1.5">
                {step.visual}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}