import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { Image } from "@/components/ui/image";
import Lightbox from "@/components/gallery/Lightbox";
import { GALLERY_CATEGORIES } from "@/lib/gallery";
import { cn } from "@/lib/utils";

export default function GalleryExplorer({ photos }) {
  const [category, setCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = useMemo(() => {
    const present = new Set(photos.map((photo) => photo.category).filter(Boolean));
    const ordered = GALLERY_CATEGORIES.filter((name) => present.has(name));
    const extras = Array.from(present).filter((name) => !GALLERY_CATEGORIES.includes(name));
    return ["All", ...ordered, ...extras];
  }, [photos]);

  const counts = useMemo(
    () =>
      photos.reduce((acc, photo) => {
        const key = photo.category || "Other";
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {}),
    [photos]
  );

  const filtered = useMemo(
    () => (category === "All" ? photos : photos.filter((photo) => photo.category === category)),
    [photos, category]
  );

  function selectCategory(next) {
    setCategory(next);
    setLightboxIndex(null);
  }

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((name) => {
            const active = category === name;
            const count = name === "All" ? photos.length : counts[name] || 0;
            return (
              <button
                key={name}
                type="button"
                onClick={() => selectCategory(name)}
                aria-pressed={active}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-display text-[12.5px] font-bold transition-all duration-300",
                  active
                    ? "border-navy bg-navy text-white shadow-[0_12px_26px_-16px_rgba(18,35,74,0.85)]"
                    : "border-hairline bg-white text-slateink hover:-translate-y-0.5 hover:border-navy/20 hover:text-navy"
                )}
              >
                {name}
                <span
                  className={cn(
                    "font-mono text-[9px] font-medium",
                    active ? "text-ice/85" : "text-slateink"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slateink">
          Showing {filtered.length} of {photos.length} photos
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((photo, i) => {
            const meta = [photo.category, photo.scale, photo.condition]
              .filter(Boolean)
              .join(" · ");
            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(i)}
                aria-label={`Open ${photo.title} photo`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.3) }}
                className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-hairline bg-white text-left shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-studio">
                  <Image
                    src={photo.image_url}
                    alt={photo.title}
                    fittingType="fill"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute right-3 top-3 grid h-9 w-9 translate-y-1 place-items-center rounded-full border border-white/30 bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="font-display text-[16px] font-bold leading-tight tracking-[-0.015em] text-navy">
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
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      <Lightbox
        photos={filtered}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </div>
  );
}