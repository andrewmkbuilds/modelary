import Reveal from "@/components/site/Reveal";

export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="relative overflow-hidden border-b border-hairline">
      <div className="pointer-events-none absolute -right-20 -top-24 h-[360px] w-[360px] rounded-full bg-ice/40 blur-[110px]" />
      <div className="shell relative py-16 sm:py-20">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-navy/25" />
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-[22ch] font-display text-[clamp(2.4rem,5vw,3.9rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-navy">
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