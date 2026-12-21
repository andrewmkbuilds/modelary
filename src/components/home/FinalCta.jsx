import { Link } from "@tanstack/react-router";
import Reveal from "@/components/site/Reveal";
import DownloadButton from "@/components/site/DownloadButton";

export default function FinalCta() {
  return (
    <section id="download" className="scroll-mt-20 bg-studio px-0 pb-20 sm:pb-28">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[28px] bg-navy px-6 py-16 text-center sm:px-12 sm:py-24">
          <div className="pointer-events-none absolute -left-24 -top-24 h-[380px] w-[380px] rounded-full bg-ice/15 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-32 right-0 h-[360px] w-[360px] rounded-full bg-tangerine/15 blur-[120px]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ice/40 to-transparent" />

          <div className="relative mx-auto max-w-[42rem]">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ice/70">
                Coming to iOS &amp; Android
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white">
                Give Your Collection
                <br />
                <span className="font-serif font-normal italic text-ice">a Home.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-[40ch] text-[16.5px] leading-[1.65] text-white/65">
                Start organising your models with Modelary. Free to start, with paid extras when
                your collection grows.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <DownloadButton variant="accent" label="Get Started" />
              <Link
                to="/features"
                className="inline-flex items-center justify-center rounded-[10px] border border-white/20 px-6 py-3.5 font-display text-[15px] font-medium text-white transition-colors hover:border-white/40 hover:bg-white/5"
              >
                See what's inside
              </Link>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-white/65">
                No spam. One message when the app is live.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}