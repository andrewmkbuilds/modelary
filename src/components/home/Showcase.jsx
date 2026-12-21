import Reveal from "@/components/site/Reveal";
import PhoneFrame from "@/components/site/PhoneFrame";
import HomeScreen from "@/components/site/screens/HomeScreen";
import DetailScreen from "@/components/site/screens/DetailScreen";
import StatsScreen from "@/components/site/screens/StatsScreen";
import DownloadButton from "@/components/site/DownloadButton";

const screens = [
  { label: "Home", node: <HomeScreen /> },
  { label: "Model details", node: <DetailScreen /> },
  { label: "Statistics", node: <StatsScreen /> },
];

export default function Showcase() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-ice/10 blur-[130px]" />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[36rem]">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ice/70">
              Inside the app
            </p>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              A Better Way to See Your Collection.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[32ch] text-[15px] leading-[1.65] text-white/60">
              Five tabs, one library. Everything you add is a few taps from being found again.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 no-scrollbar md:justify-center md:gap-8 md:overflow-visible">
          {screens.map((screen, i) => (
            <Reveal
              key={screen.label}
              delay={i * 0.12}
              className={`shrink-0 snap-center ${i === 1 ? "md:-translate-y-6" : ""}`}
            >
              <PhoneFrame className="w-[190px] sm:w-[214px]">
                {screen.node}
              </PhoneFrame>
              <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-white/65">
                {screen.label}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-14 flex justify-center">
          <DownloadButton variant="accent" label="Download Modelary" />
        </Reveal>
      </div>
    </section>
  );
}