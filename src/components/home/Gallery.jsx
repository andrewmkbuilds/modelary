import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import Lightbox from "@/components/gallery/Lightbox";
import { media } from "@/lib/media";

const shots = [
  {
    id: "classic",
    src: media.galleryCarClassic,
    alt: "Navy blue 1:18 diecast classic muscle car displayed on an oak shelf",
    title: "Classic muscle car",
    meta: "Diecast · 1:18 · Mint in box",
    ratio: "aspect-[4/5]",
  },
  {
    id: "race",
    src: media.galleryCarRace,
    alt: "Tangerine orange 1:43 diecast racing car on a white display plinth",
    title: "Touring race car",
    meta: "Diecast · 1:43 · Displayed",
    ratio: "aspect-[4/3]",
  },
  {
    id: "fighter",
    src: media.aircraft,
    alt: "Scale model aircraft photographed in soft studio light",
    title: "Fighter aircraft",
    meta: "Aircraft · 1:72 · Displayed",
    ratio: "aspect-[4/3]",
  },
  {
    id: "warbird",
    src: media.galleryPlaneWarbird,
    alt: "Olive green 1:72 propeller warbird model on a wooden workbench",
    title: "Propeller warbird",
    meta: "Aircraft · 1:72 · In build",
    ratio: "aspect-[4/5]",
  },
  {
    id: "sports",
    src: media.diecast,
    alt: "Diecast sports car model in a collector's library",
    title: "Sports car",
    meta: "Diecast · 1:18 · Boxed",
    ratio: "aspect-[4/5]",
  },
  {
    id: "airliner",
    src: media.galleryPlaneAirliner,
    alt: "White and navy 1:144 airliner model on a display stand",
    title: "Airliner",
    meta: "Aircraft · 1:144 · Boxed",
    ratio: "aspect-[4/3]",
  },
];

const lightboxPhotos = shots.map((shot) => ({
  id: shot.id,
  title: shot.title,
  image_url: shot.src,
  description: "",
  credit: "",
  category: "",
  scale: "",
  condition: shot.meta,
}));

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <section id="gallery" className="scroll-mt-24 border-y border-hairline bg-white py-20 sm:py-28">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[36rem]">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-navy/25" />
              In the collection
            </p>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-navy">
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
            <Reveal key={shot.id} delay={(i % 3) * 0.07} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                aria-label={`Open ${shot.title} photo`}
                className="group relative block w-full overflow-hidden rounded-[18px] border border-hairline bg-studio text-left transition-shadow duration-500 hover:shadow-lift"
              >
                <div className={`relative w-full ${shot.ratio}`}>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fittingType="fill"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent transition-opacity duration-500 group-hover:from-navy/90" />
                </div>
                <span className="pointer-events-none absolute right-4 top-4 grid h-9 w-9 translate-y-1 place-items-center rounded-full border border-white/30 bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </span>
                <span className="absolute inset-x-0 bottom-0 block p-4 sm:p-5">
                  <span className="block font-display text-[15.5px] font-bold leading-tight tracking-[-0.015em] text-white">
                    {shot.title}
                  </span>
                  <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.12em] text-ice/85 sm:text-[9.5px]">
                    {shot.meta}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 text-center text-[12.5px] text-slateink">
            Sample photographs illustrating the types of models Modelary is built to catalogue. Tap
            a photo to view it full screen.
          </p>
        </Reveal>
      </div>

      <Lightbox
        photos={lightboxPhotos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </section>
  );
}