import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";

export default function CommunityGalleryGrid({ photos }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo, i) => {
        const meta = [photo.category, photo.scale, photo.condition].filter(Boolean).join(" · ");
        return (
          <Reveal key={photo.id} delay={(i % 3) * 0.06} className="h-full">
            <figure className="flex h-full flex-col overflow-hidden rounded-[20px] border border-hairline bg-white shadow-card">
              <div className="relative aspect-[4/3] w-full bg-studio">
                <Image
                  src={photo.image_url}
                  alt={photo.title}
                  fittingType="fill"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
              <figcaption className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="font-display text-[16px] font-semibold leading-tight tracking-[-0.015em] text-navy">
                  {photo.title}
                </p>
                {meta && (
                  <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-slateink">
                    {meta}
                  </p>
                )}
                {photo.description && (
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-slateink">
                    {photo.description}
                  </p>
                )}
                {photo.credit && (
                  <p className="mt-auto pt-3 text-[12px] text-slateink">Photo: {photo.credit}</p>
                )}
              </figcaption>
            </figure>
          </Reveal>
        );
      })}
    </div>
  );
}