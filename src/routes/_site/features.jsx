import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import FinalCta from "@/components/home/FinalCta";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/features")({
  head: () =>
    pageMeta({
      title: "Features — Modelary Collection Manager",
      description:
        "Explore Modelary's collection library, detailed model records, wishlist, statistics, build logs and search, designed for scale-model collectors.",
      path: "/features",
    }),
  component: FeaturesPage,
});

const blocks = [
  {
    number: "01",
    title: "Your Digital Collection",
    copy: "One library for every model you own. Browse it as a photograph-led grid, a compact list, or open a single record for everything about that model.",
    points: [
      "Model name, manufacturer and scale on every card",
      "Category filters for diecast, aircraft, kits and more",
      "Grid and list views for large collections",
      "Cover photograph chosen by you",
    ],
    image: media.diecast,
    alt: "A diecast sports car model in a collector's library",
  },
  {
    number: "02",
    title: "Detailed Model Records",
    copy: "The information that disappears over time, kept in one place: product code, edition, variant, condition, packaging, purchase details and personal notes.",
    points: [
      "Basic details: manufacturer, product code, scale, release year",
      "Condition and packaging, including whether the box is kept",
      "Purchase date, price, currency and seller",
      "Tags, notes and an estimated value with the date it was set",
    ],
    image: media.macro,
    alt: "Macro detail of a scale model interior",
  },
  {
    number: "03",
    title: "Your Wishlist",
    copy: "A separate list for the models you are still hunting. Add expected prices and priorities, then move an item into your collection when it arrives.",
    points: [
      "Expected price and priority on every entry",
      "Reference photographs and notes",
      "Move to collection when purchased, with details prefilled",
    ],
    image: media.aircraft,
    alt: "A scale model aircraft photographed in studio light",
  },
  {
    number: "04",
    title: "Collection Statistics",
    copy: "See the shape of your collection: how many models, which categories dominate, what you have recorded spending, and what your collection is estimated to be worth.",
    points: [
      "Total models and category breakdown",
      "Recorded purchase spending over time",
      "Estimated collection value from your own records",
      "Wishlist size and recently added models",
    ],
    image: media.train,
    alt: "A scale model steam locomotive on a section of track",
  },
  {
    number: "05",
    title: "Build Logs",
    copy: "For model kits that take weeks. Track build status, keep progress photographs, record the paints and materials you used, and note the date it was finished.",
    points: [
      "Status: not started, in progress, paused or completed",
      "Progress photographs attached to the build",
      "Paints, materials and modification notes",
      "Start and completion dates",
    ],
    image: media.plastic,
    alt: "Plastic model kit sprues arranged on a white surface",
  },
  {
    number: "06",
    title: "Find Anything",
    copy: "Search across names, manufacturers, product codes, scales and tags, then narrow with filters and sort the way you actually think about your collection.",
    points: [
      "Search by name, manufacturer, product code or tag",
      "Filter by category, scale, condition and purchase year",
      "Sort by date added, price, value, manufacturer or alphabetically",
      "Duplicate warnings when a product code already exists",
    ],
    image: media.more,
    alt: "A curated arrangement of small collectible models",
  },
];

const roadmap = [
  "CSV import and export of collection records",
  "Multiple custom collections",
  "Shareable showcase links for selected models",
  "Collection backup and restore",
];

function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title={
          <>
            Built around the
            <br />
            <span className="font-serif font-normal italic">collector's detail.</span>
          </>
        }
        description="Modelary is not a generic inventory app with model fields bolted on. Every screen is shaped around how scale models are actually collected, catalogued and displayed."
      />

      <div className="bg-white">
        {blocks.map((block, index) => (
          <section
            key={block.number}
            className={`border-b border-hairline py-14 sm:py-20 ${index % 2 === 1 ? "bg-studio/60" : "bg-white"}`}
          >
            <div className="shell grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <Reveal className={`lg:col-span-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <span className="font-mono text-[11px] tracking-[0.2em] text-slateink">
                  {block.number}
                </span>
                <h2 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-navy">
                  {block.title}
                </h2>
                <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.7] text-slateink">
                  {block.copy}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {block.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[14.5px] leading-[1.6] text-navy">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-tangerine" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} className={`lg:col-span-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-hairline bg-studio">
                  <Image
                    src={block.image}
                    alt={block.alt}
                    fittingType="fill"
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-studio py-16 sm:py-20">
        <div className="shell">
          <Reveal className="max-w-[38rem]">
            <p className="eyebrow">On the roadmap</p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-navy">
              Planned, not promised.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-slateink">
              These are in planning. They are not available in the app today, and we will only ship
              them once they are genuinely useful.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {roadmap.map((item, i) => (
              <Reveal key={item} delay={i * 0.05}>
                <div className="flex items-center gap-3 rounded-[14px] border border-dashed border-hairline bg-white px-4 py-3.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-slateink/40" />
                  <span className="text-[14.5px] text-navy">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}