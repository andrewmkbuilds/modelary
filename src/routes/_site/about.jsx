import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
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
  return (
    <>
      <PageHero
        eyebrow="About Modelary"
        title={
          <>
            A digital home for
            <br />
            <span className="font-serif font-normal italic">every collection.</span>
          </>
        }
        description="Modelary began with a simple observation: collectors take extraordinary care of their models, but the information about them lives in spreadsheets, notes and camera rolls. We are building the place that information deserves."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="shell">
          <Reveal>
            <div className="relative aspect-[16/7] overflow-hidden rounded-[24px] bg-studio">
              <Image
                src={media.room}
                alt="A collector's room with illuminated shelves of scale models"
                fittingType="fill"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-navy">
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
                  detailed records, photographs, a wishlist, build logs and honest statistics. It
                  should feel like a digital display cabinet, not an inventory system.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-hairline bg-studio py-16 sm:py-20">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Who it is for</p>
            <h2 className="mt-4 max-w-[28ch] font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-navy">
              Collectors of every kind of small thing.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {audience.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="h-full rounded-[18px] border border-hairline bg-white p-6">
                  <h3 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-slateink">{item.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">What we believe</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-navy">
              Four principles we design against.
            </h2>
          </Reveal>
          <div className="lg:col-span-8">
            <div className="divide-y divide-hairline">
              {beliefs.map(([title, copy], i) => (
                <Reveal key={title} delay={i * 0.05}>
                  <div className="flex gap-5 py-6 first:pt-0">
                    <span className="mt-1 font-mono text-[11px] tracking-[0.18em] text-slateink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-navy">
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