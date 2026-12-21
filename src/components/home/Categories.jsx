import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { media } from "@/lib/media";

const categories = [
  { name: "Diecast Cars", scales: "1:18 · 1:24 · 1:43", img: media.diecast },
  { name: "Aircraft", scales: "1:72 · 1:144 · 1:200", img: media.aircraft },
  { name: "Motorcycles", scales: "1:12 · 1:18", img: media.motorcycle },
  { name: "Ships", scales: "1:350 · 1:700", img: media.ship },
  { name: "Military Models", scales: "1:35 · 1:48", img: media.military },
  { name: "Model Trains", scales: "HO · N · OO", img: media.train },
  { name: "Plastic Model Kits", scales: "1:24 · 1:48", img: media.plastic },
  { name: "More Collectibles", scales: "Mixed scales", img: media.more },
];

export default function Categories() {
  return (
    <section id="categories" className="scroll-mt-24 bg-studio py-20 sm:py-28">
      <div className="shell">
        <Reveal className="max-w-[44rem]">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-navy/25" />
            Built for every collector
          </p>
          <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-navy">
            Whatever You Collect, It Belongs Here.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, i) => (
            <Reveal key={category.name} delay={(i % 4) * 0.06}>
              <article className="group h-full overflow-hidden rounded-[18px] border border-hairline bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-[4/3] overflow-hidden bg-studio">
                  <Image
                    src={category.img}
                    alt={`${category.name} collectibles`}
                    fittingType="fill"
                    className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                  <h3 className="font-display text-[15px] font-semibold tracking-[-0.015em] text-navy">
                    {category.name}
                  </h3>
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] text-slateink">
                    {category.scales}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}