import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

export default function Lightbox({ photos, index, onClose, onIndexChange }) {
  const open = index !== null && index >= 0;
  const photo = open ? photos[index] : null;
  const total = photos.length;
  const touchStartX = useRef(null);

  const go = useCallback(
    (direction) => {
      if (!open || total < 2) return;
      onIndexChange((index + direction + total) % total);
    },
    [open, index, total, onIndexChange]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  function onTouchStart(event) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function onTouchEnd(event) {
    if (touchStartX.current === null) return;
    const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) go(delta < 0 ? 1 : -1);
  }

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="max-w-[min(1120px,94vw)] gap-0 overflow-hidden border-white/10 bg-navy p-0 text-white sm:rounded-[24px] [&>button]:right-4 [&>button]:top-4 [&>button]:z-20 [&>button]:grid [&>button]:h-10 [&>button]:w-10 [&>button]:place-items-center [&>button]:rounded-full [&>button]:bg-white/10 [&>button]:text-white [&>button]:opacity-100 [&>button]:backdrop-blur [&>button]:transition-colors [&>button]:hover:bg-white/20 [&>button]:focus-visible:ring-white">
        {photo && (
          <>
            <DialogTitle className="sr-only">{photo.title}</DialogTitle>
            <DialogDescription className="sr-only">
              Photo {index + 1} of {total} in the Modelary gallery.
            </DialogDescription>

            <div
              className="relative flex h-[min(64vh,600px)] w-full items-center justify-center overflow-hidden bg-navy"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.01 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={photo.image_url}
                    alt={photo.title}
                    fittingType="fit"
                    className="absolute inset-0 h-full w-full"
                  />
                </motion.div>
              </AnimatePresence>

              <span className="absolute left-4 top-4 rounded-full bg-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ice backdrop-blur">
                {index + 1} / {total}
              </span>

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-all hover:bg-white/20 active:scale-95 sm:left-5"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-all hover:bg-white/20 active:scale-95 sm:right-5"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-white/10 px-5 py-4 sm:px-7 sm:py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="font-display text-[19px] font-bold tracking-[-0.02em] text-white">
                  {photo.title}
                </p>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ice/80">
                  {[photo.category, photo.scale, photo.condition].filter(Boolean).join(" · ")}
                </p>
              </div>
              {photo.description && (
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-white/70">
                  {photo.description}
                </p>
              )}
              {photo.credit && (
                <p className="mt-1 text-[12px] text-white/55">Photo: {photo.credit}</p>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}