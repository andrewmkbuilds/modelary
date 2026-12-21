import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import DownloadButton from "@/components/site/DownloadButton";

export default function FinalCta() {
  return (
    <section id="download" className="scroll-mt-20 bg-studio px-0 pb-20 sm:pb-28">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-navy px-6 py-16 text-center sm:px-12 sm:py-28">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-ice/20 blur-[110px] animate-aurora" />
              <div className="absolute -bottom-32 right-0 h-[380px] w-[380px] rounded-full bg-tangerine/20 blur-[120px] animate-aurora-slow" />
              <div className="absolute inset-0 grid-lines-light opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ice/50 to-transparent" />
            </div>

            <div className="relative mx-auto max-w-[44rem]">
              <p className="flex items-center justify-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ice/80">
                <span className="h-px w-8 bg-ice/30" />
                Coming to iOS &amp; Android
                <span className="h-px w-8 bg-ice/30" />
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.3rem,5.4vw,4.2rem)] font-extrabold leading-[0.96] tracking-[-0.045em] text-white">
                Give Your Collection
                <br />
                <span className="font-serif font-medium italic text-gradient-light">a Home.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-[40ch] text-[16.5px] leading-[1.65] text-white/70">
                Start organising your models with Modelary. Free to start, with paid extras when
                your collection grows.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <DownloadButton variant="accent" label="Get Started" magnetic />
                <Link
                  to="/features"
                  className="group inline-flex items-center justify-center gap-2 rounded-[12px] border border-white/20 px-6 py-3.5 font-display text-[15px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/5"
                >
                  See what's inside
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-white/65">
                No spam. One message when the app is live.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}