import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Image } from "@/components/ui/image";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import SpotlightCard from "@/components/site/SpotlightCard";
import FinalCta from "@/components/home/FinalCta";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/about")({
  head: () =>
    pageMeta({
      title: "About Modelary — Built for Scale-Model Collectors",
      description:
        "Modelary exists to give physical scale-model collections a proper digital home. Learn who it is built for and what we believe about collecting.",
      path: "/about",
    }),
  component: AboutPage,
});

const audience = [
  {
    title: "Diecast collectors",
    copy: "Rows of 1:18 and 1:43 cars where the product code and edition matter as much as the paint.",
  },
  {
    title: "Aircraft and military modellers",
    copy: "Liveries, registrations, squadrons and kit numbers that are easy to forget and hard to re-find.",
  },
  {
    title: "Model kit builders",
    copy: "Kits that take weeks, with paints, modifications and progress photographs worth keeping.",
  },
  {
    title: "Railway and ship enthusiasts",
    copy: "Collections built over years, where scale and era tell the story as much as the model.",
  },
];

const beliefs = [
  ["Detail without friction", "A record should hold everything that matters, and still take a minute to add."],
  ["Your photographs, your library", "Photos of your models belong with the model, not lost in a camera roll."],
  ["Honest numbers", "Estimated values are estimates. We say so, plainly, wherever we show them."],
  ["Privacy by default", "Nothing about your collection is public unless you choose to share it."],
];

function AboutPage() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  useEffect(() => setMounted(true), []);

  return (
    <>
      <PageHero
        eyebrow="About Modelary"
        title={
          <>
            A digital home for
            <br />
            <span className="font-serif font-medium italic">every collection.</span>
          </>
        }
        description="Modelary began with a simple observation: collectors take extraordinary care of their models, but the information about them lives in spreadsheets, notes and camera rolls. We are building the place that information deserves."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="shell">
          <Reveal>
            <div
              ref={imageRef}
              className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-studio shadow-lift sm:aspect-[16/7]"
            >
              <motion.div
                style={mounted && !reduce ? { y: imageY } : undefined}
                className="absolute inset-[-8%]"
              >
                <Image
                  src={media.room}
                  alt="A collector's room with illuminated shelves of scale models"
                  fittingType="fill"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/5 to-transparent" />
              <p className="absolute bottom-6 left-6 right-6 font-display text-[clamp(1.3rem,2.6vw,2rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">
                Your Collection, Beautifully Organised.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 className="font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.03em] text-navy">
                Why we are building it
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-8">
              <div className="space-y-5 text-[16.5px] leading-[1.75] text-slateink">
                <p>
                  A collection of fifty models is easy to hold in your head. A collection of five
                  hundred is not. Somewhere in between, the details start to blur: which edition this
                  was, what you paid for it, whether the box is in storage, whether you already own
                  the same car in a different colour.
                </p>
                <p>
                  Most collectors solve this with a spreadsheet, a notes app, or memory. Those tools
                  were not designed for scale models, so they leave out the fields that actually
                  matter: manufacturer, product code, scale, edition, condition, build status.
                </p>
                <p>
                  Modelary is a dedicated collection manager for physical scale models. One library,
                  detailed records, photographs, a wishlist, build logs and honest statistics.
                </p>
              </div>
              <Reveal delay={0.1}>
                <blockquote className="mt-8 border-l-2 border-tangerine pl-5 sm:pl-6">
                  <p className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold leading-[1.15] tracking-[-0.035em] text-navy">
                    It should feel like a digital display cabinet, not an inventory system.
                  </p>
                </blockquote>
              </Reveal>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-hairline bg-studio py-16 sm:py-20">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Who it is for</p>
            <h2 className="mt-4 max-w-[28ch] font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-navy">
              Collectors of every kind of small thing.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {audience.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06} className="h-full">
                <SpotlightCard className="group h-full rounded-[20px] border border-hairline bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-navy/15 hover:shadow-lift">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-slateink transition-colors duration-300 group-hover:text-tangerine">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-[18px] font-bold tracking-[-0.02em] text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-slateink">{item.copy}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">What we believe</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-navy">
              Four principles we design against.
            </h2>
          </Reveal>
          <div className="lg:col-span-8">
            <div className="divide-y divide-hairline">
              {beliefs.map(([title, copy], i) => (
                <Reveal key={title} delay={i * 0.05}>
                  <div className="group flex gap-5 py-6 transition-transform duration-300 first:pt-0 hover:translate-x-1">
                    <span className="mt-1 font-mono text-[11px] tracking-[0.18em] text-slateink transition-colors duration-300 group-hover:text-tangerine">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[18px] font-bold tracking-[-0.02em] text-navy">
                        {title}
                      </h3>
                      <p className="mt-1.5 max-w-[52ch] text-[15px] leading-[1.7] text-slateink">
                        {copy}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}