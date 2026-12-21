import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import PhoneFrame from "@/components/site/PhoneFrame";
import CollectionScreen from "@/components/site/screens/CollectionScreen";
import DownloadButton from "@/components/site/DownloadButton";
import { media } from "@/lib/media";

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: reduce ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-0 h-[460px] w-[460px] rounded-full bg-ice/45 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-ice/30 blur-[120px]" />

      <div className="shell relative pb-20 pt-12 lg:pb-28 lg:pt-16">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 xl:col-span-5">
            <motion.p {...rise(0)} className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-navy/25" />
              Collection manager for scale models
            </motion.p>

            <motion.h1
              {...rise(0.06)}
              className="mt-6 font-display text-[clamp(2.85rem,6.4vw,4.85rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-navy"
            >
              Your Collection.
              <br />
              <span className="font-serif font-normal italic tracking-[-0.015em]">
                One Beautiful
              </span>{" "}
              Place.
            </motion.h1>

            <motion.p {...rise(0.14)} className="mt-7 max-w-[31rem] text-[17px] leading-[1.65] text-slateink">
              Keep every scale model organised, documented and easy to find. Modelary brings
              your entire collection together in one beautifully designed app.
            </motion.p>

            <motion.div {...rise(0.22)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <DownloadButton />
              <Link
                to="/"
                hash="features"
                className="group inline-flex items-center justify-center gap-2 rounded-[10px] border border-hairline bg-white px-6 py-3.5 font-display text-[15px] font-medium text-navy transition-colors hover:border-navy/25"
              >
                Explore Features
                <ArrowRight className="h-4 w-4 text-slateink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-navy" />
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

          <div className="lg:col-span-6 xl:col-span-7">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={reduce ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-[28px] bg-navy">
                <div className="relative aspect-[5/6] w-full sm:aspect-[6/5] lg:aspect-[5/5.4]">
                  <Image
                    src={media.hero}
                    alt="A collector's display cabinet filled with scale model cars"
                    fittingType="fill"
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/0 to-navy/10" />
                <div className="absolute left-6 top-6 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 backdrop-blur-md">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/85">
                    142 models · 1 library
                  </span>
                </div>
              </div>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 30 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-10 left-3 sm:left-8"
              >
                <PhoneFrame className="w-[152px] sm:w-[186px]">
                  <CollectionScreen />
                </PhoneFrame>
              </motion.div>

              <motion.div
                initial={reduce ? false : { opacity: 0, x: 16 }}
                animate={reduce ? undefined : { opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -right-2 bottom-6 hidden rounded-2xl border border-hairline bg-white/95 px-4 py-3 shadow-card backdrop-blur sm:block"
              >
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-slateink">
                  Collection value
                </p>
                <p className="mt-1 font-display text-[19px] font-semibold tracking-[-0.02em] text-navy">
                  AED 61,480
                </p>
                <p className="mt-0.5 text-[11.5px] text-slateink">Estimated from your records</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}