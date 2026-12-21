import Reveal from "@/components/site/Reveal";

export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="relative overflow-hidden border-b border-hairline bg-studio">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-28 h-[420px] w-[420px] rounded-full bg-ice/70 blur-[120px] animate-aurora" />
        <div className="absolute -left-28 top-1/2 h-[320px] w-[320px] rounded-full bg-tangerine/15 blur-[130px] animate-aurora-slow" />
        <div className="absolute inset-0 grid-lines opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      </div>
      <div className="shell relative py-16 sm:py-24">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-navy/25" />
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-[24ch] font-display text-[clamp(2.4rem,5.4vw,4.2rem)] font-extrabold leading-[0.96] tracking-[-0.045em] text-navy">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.65] text-slateink">{description}</p>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}