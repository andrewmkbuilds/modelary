import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Heart, Home, Layers, Search } from "lucide-react";
import { Image } from "@/components/ui/image";
import PhoneFrame from "@/components/site/PhoneFrame";
import HomeScreen from "@/components/site/screens/HomeScreen";
import CollectionScreen from "@/components/site/screens/CollectionScreen";
import DetailScreen from "@/components/site/screens/DetailScreen";
import StatsScreen from "@/components/site/screens/StatsScreen";
import WishlistScreen from "@/components/site/screens/WishlistScreen";
import DownloadButton from "@/components/site/DownloadButton";
import AnimatedCounter from "@/components/site/AnimatedCounter";
import { media } from "@/lib/media";
import { cn } from "@/lib/utils";

const demos = [
  { id: "home", label: "Home", icon: Home, screen: <HomeScreen /> },
  { id: "collection", label: "Collection", icon: Layers, screen: <CollectionScreen /> },
  { id: "detail", label: "Record", icon: Search, screen: <DetailScreen /> },
  { id: "stats", label: "Stats", icon: BarChart3, screen: <StatsScreen /> },
  { id: "wishlist", label: "Wishlist", icon: Heart, screen: <WishlistScreen /> },
];

const ticker = [
  "Diecast Cars",
  "Aircraft",
  "Motorcycles",
  "Ships",
  "Military Models",
  "Model Trains",
  "Model Kits",
  "1:18 · 1:43 · 1:72 · 1:144",
];

export default function Hero() {
  const [active, setActive] = useState("home");
  const [mounted, setMounted] = useState(false);
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const visualRef = useRef(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 90, damping: 20, mass: 0.6 });
  const smy = useSpring(my, { stiffness: 90, damping: 20, mass: 0.6 });
  const bgX = useTransform(smx, [-0.5, 0.5], [-10, 10]);
  const bgY = useTransform(smy, [-0.5, 0.5], [-8, 8]);
  const phoneX = useTransform(smx, [-0.5, 0.5], [12, -12]);
  const phoneY = useTransform(smy, [-0.5, 0.5], [8, -8]);
  const chipX = useTransform(smx, [-0.5, 0.5], [-16, 16]);
  const chipY = useTransform(smy, [-0.5, 0.5], [-12, 12]);

  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  useEffect(() => setMounted(true), []);

  const rise = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduce ? 0 : 0.85,
      delay: reduce ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  function onPointerMove(event) {
    if (reduce || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function onPointerLeave() {
    mx.set(0);
    my.set(0);
  }

  const activeDemo = demos.find((d) => d.id === active) ?? demos[0];

  return (
    <section
      ref={sectionRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div style={mounted && !reduce ? { y: glowY } : undefined} className="absolute inset-0">
          <div className="absolute -left-32 -top-20 h-[520px] w-[520px] rounded-full bg-ice/70 blur-[130px] animate-aurora" />
          <div className="absolute right-[-8%] top-1/4 h-[420px] w-[420px] rounded-full bg-ice/40 blur-[120px] animate-aurora-slow" />
          <div className="absolute bottom-[-12%] left-1/3 h-[320px] w-[320px] rounded-full bg-tangerine/10 blur-[120px]" />
        </motion.div>
        <div className="absolute inset-0 grid-lines opacity-60 [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_75%)]" />
      </div>

      <div className="shell relative pb-16 pt-12 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 xl:col-span-5">
            <motion.p {...rise(0)} className="eyebrow flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-tangerine/60 animate-pulse-dot" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-tangerine" />
              </span>
              Collection manager for scale models
            </motion.p>

            <motion.h1
              {...rise(0.06)}
              className="mt-6 font-display text-[clamp(2.9rem,6.4vw,5rem)] font-extrabold leading-[0.93] tracking-[-0.045em] text-navy"
            >
              Your Collection.
              <br />
              <span className="font-serif font-medium italic tracking-[-0.02em]">
                One Beautiful
              </span>{" "}
              Place.
            </motion.h1>

            <motion.p
              {...rise(0.14)}
              className="mt-7 max-w-[32rem] text-[17px] leading-[1.65] text-slateink"
            >
              Keep every scale model organised, documented and easy to find. Modelary brings your
              entire collection together in one beautifully designed app.
            </motion.p>

            <motion.div
              {...rise(0.22)}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <DownloadButton magnetic />
              <Link
                to="/"
                hash="features"
                className="group inline-flex items-center justify-center gap-2 rounded-[12px] border border-hairline bg-white/80 px-6 py-3.5 font-display text-[15px] font-bold text-navy backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-navy/25 hover:bg-white hover:shadow-card"
              >
                Explore Features
                <ArrowRight className="h-4 w-4 text-slateink transition-transform duration-300 group-hover:translate-x-1 group-hover:text-navy" />
              </Link>
            </motion.div>

            <motion.div
              {...rise(0.3)}
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hairline pt-6"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-slateink">
                Coming to iOS &amp; Android
              </span>
              <span className="h-[3px] w-[3px] rounded-full bg-hairline" />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-slateink">
                Built for every collector
              </span>
            </motion.div>
          </div>

          <div ref={visualRef} className="lg:col-span-6 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduce ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative [perspective:1400px]"
            >
              <motion.div style={mounted && !reduce ? { x: bgX, y: bgY } : undefined}>
                <div className="relative overflow-hidden rounded-[32px] bg-navy shadow-lift">
                  <div className="relative aspect-[5/6] w-full sm:aspect-[6/5] lg:aspect-[5/5.3]">
                    <Image
                      src={media.hero}
                      alt="A collector's display cabinet filled with scale model cars"
                      fittingType="fill"
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/0 to-navy/15" />
                  <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-tangerine animate-pulse-dot" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/90">
                      142 models · 1 library
                    </span>
                  </div>
                  <p className="absolute bottom-6 right-6 hidden text-right font-display text-[15px] font-bold text-white sm:block">
                    Your Collection, Beautifully Organised.
                  </p>
                </div>
              </motion.div>

              <motion.div
                style={mounted && !reduce ? { x: phoneX, y: phoneY } : undefined}
                className="absolute -bottom-10 left-2 sm:left-8"
              >
                <PhoneFrame className="w-[148px] sm:w-[180px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: reduce ? 0 : 0.28, ease: "easeOut" }}
                      className="h-full w-full"
                    >
                      {activeDemo.screen}
                    </motion.div>
                  </AnimatePresence>
                </PhoneFrame>
              </motion.div>

              <motion.div
                style={mounted && !reduce ? { x: chipX, y: chipY } : undefined}
                className="absolute -right-2 bottom-28 hidden rounded-2xl border border-hairline bg-white/90 px-4 py-3 shadow-card backdrop-blur-md sm:block"
              >
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-slateink">
                  Collection value
                </p>
                <p className="mt-1 font-mono text-[20px] font-semibold tracking-[-0.02em] text-navy">
                  <AnimatedCounter value={61480} prefix="AED " />
                </p>
                <p className="mt-0.5 text-[11.5px] text-slateink">Estimated from your records</p>
              </motion.div>
            </motion.div>

            <motion.div
              {...rise(0.4)}
              className="mt-16 flex flex-wrap justify-center gap-2 sm:mt-14"
            >
              {demos.map((demo) => {
                const Icon = demo.icon;
                const isActive = demo.id === active;
                return (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => setActive(demo.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "group flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-display text-[12.5px] font-bold transition-all duration-300",
                      isActive
                        ? "border-navy bg-navy text-white shadow-[0_12px_26px_-16px_rgba(18,35,74,0.85)]"
                        : "border-hairline bg-white/80 text-slateink hover:-translate-y-0.5 hover:border-navy/25 hover:text-navy"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-3.5 w-3.5",
                        isActive ? "text-tangerine" : "text-slateink group-hover:text-navy"
                      )}
                    />
                    {demo.label}
                  </button>
                );
              })}
            </motion.div>
            <p className="mt-3 text-center font-mono text-[9.5px] uppercase tracking-[0.16em] text-slateink">
              Tap a screen to explore the app · Sample data
            </p>
          </div>
        </div>
      </div>

      <div className="relative border-y border-hairline bg-white/60 py-3 backdrop-blur-sm">
        <div className="fade-x overflow-hidden">
          <div className="flex w-max animate-marquee">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center gap-8 pr-8"
              >
                {ticker.map((label) => (
                  <span
                    key={label}
                    className="flex shrink-0 items-center gap-8 font-mono text-[10.5px] uppercase tracking-[0.2em] text-slateink"
                  >
                    {label}
                    <span className="h-1 w-1 rounded-full bg-tangerine" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}