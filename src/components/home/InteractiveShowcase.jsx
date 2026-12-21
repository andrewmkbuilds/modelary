import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BarChart3, Heart, Home, Layers, Search } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import PhoneFrame from "@/components/site/PhoneFrame";
import HomeScreen from "@/components/site/screens/HomeScreen";
import CollectionScreen from "@/components/site/screens/CollectionScreen";
import DetailScreen from "@/components/site/screens/DetailScreen";
import StatsScreen from "@/components/site/screens/StatsScreen";
import WishlistScreen from "@/components/site/screens/WishlistScreen";
import DownloadButton from "@/components/site/DownloadButton";
import AnimatedCounter from "@/components/site/AnimatedCounter";
import { cn } from "@/lib/utils";

const screens = [
  {
    id: "home",
    label: "Home",
    icon: Home,
    copy: "Totals, estimated value and recently added models on one calm home screen.",
    screen: <HomeScreen />,
  },
  {
    id: "collection",
    label: "Collection",
    icon: Layers,
    copy: "Photo-led grid with search, category filters and every model one tap away.",
    screen: <CollectionScreen />,
  },
  {
    id: "detail",
    label: "Model record",
    icon: Search,
    copy: "Manufacturer, product code, scale, edition, condition and purchase details.",
    screen: <DetailScreen />,
  },
  {
    id: "stats",
    label: "Statistics",
    icon: BarChart3,
    copy: "Category breakdown, recorded spending and an estimated value from your records.",
    screen: <StatsScreen />,
  },
  {
    id: "wishlist",
    label: "Wishlist",
    icon: Heart,
    copy: "Expected prices and priorities for the models you are still hunting.",
    screen: <WishlistScreen />,
  },
];

const sampleStats = [
  { label: "Models", value: 142 },
  { label: "Wishlist", value: 9 },
  { label: "Est. value", value: 61480, prefix: "AED " },
];

export default function InteractiveShowcase() {
  const [active, setActive] = useState("home");
  const reduce = useReducedMotion();
  const tabRefs = useRef({});
  const current = screens.find((s) => s.id === active) ?? screens[0];

  function onTabKeyDown(event) {
    const index = screens.findIndex((s) => s.id === active);
    let next = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % screens.length;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      next = (index - 1 + screens.length) % screens.length;
    if (next === null) return;
    event.preventDefault();
    const id = screens[next].id;
    setActive(id);
    tabRefs.current[id]?.focus();
  }

  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[460px] w-[860px] -translate-x-1/2 rounded-full bg-ice/15 blur-[130px] animate-aurora" />
        <div className="absolute -bottom-32 right-[-5%] h-[360px] w-[360px] rounded-full bg-tangerine/15 blur-[120px] animate-aurora-slow" />
        <div className="absolute inset-0 grid-lines-light opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      </div>

      <div className="shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ice/80">
                <span className="h-px w-8 bg-ice/30" />
                Inside the app
              </p>
              <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
                A Better Way to See Your Collection.
              </h2>
              <p className="mt-5 max-w-[42ch] text-[15px] leading-[1.65] text-white/65">
                Five tabs, one library. Tap through the screens to see how everything you add is a
                few taps from being found again.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div
                role="tablist"
                aria-label="App screens"
                aria-orientation="vertical"
                onKeyDown={onTabKeyDown}
                className="mt-8 flex gap-2 overflow-x-auto pb-2 no-scrollbar lg:flex-col lg:overflow-visible lg:pb-0"
              >
                {screens.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.id === active;
                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        tabRefs.current[item.id] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`showcase-tab-${item.id}`}
                      aria-selected={isActive}
                      aria-controls="showcase-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActive(item.id)}
                      className={cn(
                        "group flex shrink-0 items-center gap-3 rounded-[14px] border px-4 py-3 text-left transition-all duration-300 lg:w-full",
                        isActive
                          ? "border-white/20 bg-white/10 text-white backdrop-blur-xl"
                          : "border-white/10 text-white/70 hover:border-white/20 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-[10px] transition-colors duration-300",
                          isActive
                            ? "bg-tangerine text-navy"
                            : "bg-white/10 text-white/70 group-hover:bg-white/15"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-[14px] font-bold">
                          {item.label}
                        </span>
                        <span
                          className={cn(
                            "hidden max-w-[34ch] text-[12px] leading-[1.45] lg:block",
                            isActive ? "text-white/75" : "text-white/60"
                          )}
                        >
                          {item.copy}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <div
                role="tabpanel"
                id="showcase-panel"
                aria-labelledby={`showcase-tab-${current.id}`}
                className="relative flex flex-col items-center"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ice/10 blur-[90px]"
                />
                <div className="relative [perspective:1400px]">
                  <motion.div
                    animate={reduce ? undefined : { rotateY: -6, rotateX: 2 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                  >
                    <PhoneFrame className="w-[248px] sm:w-[290px]">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={current.id}
                          initial={reduce ? false : { opacity: 0, x: 22 }}
                          animate={reduce ? undefined : { opacity: 1, x: 0 }}
                          exit={reduce ? undefined : { opacity: 0, x: -22 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full w-full"
                        >
                          {current.screen}
                        </motion.div>
                      </AnimatePresence>
                    </PhoneFrame>
                  </motion.div>
                </div>

                <div className="mt-10 grid w-full max-w-[420px] grid-cols-3 gap-3">
                  {sampleStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[16px] border border-white/10 bg-white/[0.06] px-4 py-3 text-center backdrop-blur-xl"
                    >
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
                        {stat.label}
                      </p>
                      <p className="mt-1 font-mono text-[17px] font-semibold tracking-[-0.02em] text-white">
                        <AnimatedCounter value={stat.value} prefix={stat.prefix ?? ""} />
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-white/50">
                  Sample collection data
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.2} className="mt-14 flex justify-center">
          <DownloadButton variant="accent" label="Download Modelary" magnetic />
        </Reveal>
      </div>
    </section>
  );
}