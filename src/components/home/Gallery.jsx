import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { media } from "@/lib/media";

const shots = [
  {
    src: media.galleryCarClassic,
    alt: "Navy blue 1:18 diecast classic muscle car displayed on an oak shelf",
    title: "Classic muscle car",
    meta: "Diecast · 1:18 · Mint in box",
    ratio: "aspect-[4/5]",
  },
  {
    src: media.galleryCarRace,
    alt: "Tangerine orange 1:43 diecast racing car on a white display plinth",
    title: "Touring race car",
    meta: "Diecast · 1:43 · Displayed",
    ratio: "aspect-[4/3]",
  },
  {
    src: media.aircraft,
    alt: "Scale model aircraft photographed in soft studio light",
    title: "Fighter aircraft",
    meta: "Aircraft · 1:72 · Displayed",
    ratio: "aspect-[4/3]",
  },
  {
    src: media.galleryPlaneWarbird,
    alt: "Olive green 1:72 propeller warbird model on a wooden workbench",
    title: "Propeller warbird",
    meta: "Aircraft · 1:72 · In build",
    ratio: "aspect-[4/5]",
  },
  {
    src: media.diecast,
    alt: "Diecast sports car model in a collector's library",
    title: "Sports car",
    meta: "Diecast · 1:18 · Boxed",
    ratio: "aspect-[4/5]",
  },
  {
    src: media.galleryPlaneAirliner,
    alt: "White and navy 1:144 airliner model on a display stand",
    title: "Airliner",
    meta: "Aircraft · 1:144 · Boxed",
    ratio: "aspect-[4/3]",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-24 border-y border-hairline bg-white py-20 sm:py-28">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[36rem]">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-navy/25" />
              In the collection
            </p>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-navy">
              A Closer Look at What You Can Track.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[34ch] text-[15px] leading-[1.65] text-slateink">
              Diecast cars and aircraft models, the kind of pieces Modelary is built for. Each one
              gets its own record, photographs and condition notes.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 columns-2 gap-4 lg:columns-3 [&>*]:mb-4">
          {shots.map((shot, i) => (
            <Reveal key={shot.title} delay={(i % 3) * 0.07} className="break-inside-avoid">
              <figure className="group relative overflow-hidden rounded-[18px] border border-hairline bg-studio">
                <div className={`relative w-full ${shot.ratio}`}>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fittingType="fill"
                    className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="font-display text-[15.5px] font-semibold leading-tight tracking-[-0.015em] text-white">
                    {shot.title}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ice/85 sm:text-[9.5px]">
                    {shot.meta}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 text-center text-[12.5px] text-slateink">
            Sample photographs illustrating the types of models Modelary is built to catalogue.
          </p>
        </Reveal>
      </div>
    </section>
  );
}