import { Image } from "@/components/ui/image";
import { LayoutGrid, List } from "lucide-react";
import FeatureShell from "@/components/home/features/FeatureShell";
import { media } from "@/lib/media";

export default function CollectionCard({ className }) {
  return (
    <FeatureShell
      index="01"
      title="Your Digital Collection"
      copy="Keep all your models in one organised library: photographs, names, manufacturers, scales and categories."
      className={className}
    >
      <div className="grid grid-cols-3 gap-2">
        {[media.diecast, media.aircraft, media.ship].map((src, i) => (
          <div
            key={src}
            className={`relative overflow-hidden rounded-xl bg-studio ${
              i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-[4/3]"
            }`}
          >
            <Image
              src={src}
              alt="Scale model photographed in a collector's library"
              fittingType="fill"
              className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-1.5">
          {["Diecast", "1:18", "Boxed"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-hairline bg-studio px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-slateink"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-hairline p-1">
          <LayoutGrid className="h-3 w-3 text-navy" />
          <List className="h-3 w-3 text-slateink" />
        </div>
      </div>
    </FeatureShell>
  );
}