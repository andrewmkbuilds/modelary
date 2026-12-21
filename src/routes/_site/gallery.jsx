import { createFileRoute } from "@tanstack/react-router";
import { ImagePlus } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import GalleryExplorer from "@/components/gallery/GalleryExplorer";
import { listGalleryPhotos } from "@/lib/server-fns";
import { pageMeta, SUPPORT_EMAIL } from "@/lib/seo";

export const Route = createFileRoute("/_site/gallery")({
  head: () =>
    pageMeta({
      title: "Community Gallery — Modelary",
      description:
        "Browse photos of diecast cars, aircraft, model kits and more from the Modelary community. See the kinds of models Modelary helps collectors catalogue and track.",
      path: "/gallery",
    }),
  loader: () => listGalleryPhotos(),
  component: GalleryPage,
});

const mailto = `mailto:${SUPPORT_EMAIL}?subject=Community%20gallery%20photo`;

function GalleryPage() {
  const photos = Route.useLoaderData();

  return (
    <>
      <PageHero
        eyebrow="Community gallery"
        title={
          <>
            From collectors'
            <br />
            <span className="font-serif font-medium italic">shelves.</span>
          </>
        }
        description="Diecast cars, aircraft and more, photographed and shared to show Modelary in action. Every model here could sit in your own library with its own record."
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="shell">
          {photos.length === 0 ? (
            <Reveal>
              <div className="mx-auto flex max-w-[32rem] flex-col items-center rounded-[22px] border border-dashed border-hairline bg-studio/60 px-6 py-14 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ice text-navy">
                  <ImagePlus className="h-5 w-5" />
                </span>
                <h2 className="mt-5 font-display text-[22px] font-extrabold tracking-[-0.025em] text-navy">
                  The gallery is just getting started
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-slateink">
                  New photos are added regularly. Check back soon, or share a model from your own
                  collection.
                </p>
                <a
                  href={mailto}
                  className="mt-6 inline-flex items-center justify-center rounded-[10px] bg-navy px-5 py-3 font-display text-[14.5px] font-bold text-white transition-opacity hover:opacity-90"
                >
                  Email a photo to {SUPPORT_EMAIL}
                </a>
              </div>
            </Reveal>
          ) : (
            <>
              <GalleryExplorer photos={photos} />

              <Reveal delay={0.1}>
                <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-hairline bg-studio p-6 sm:flex-row sm:items-center sm:p-8">
                  <div>
                    <h2 className="font-display text-[20px] font-extrabold tracking-[-0.025em] text-navy">
                      Have a model to share?
                    </h2>
                    <p className="mt-1.5 max-w-[52ch] text-[14px] leading-[1.65] text-slateink">
                      Email a photo to the team and we'll add it to the gallery. Only send photos you
                      took or have permission to share.
                    </p>
                  </div>
                  <a
                    href={mailto}
                    className="inline-flex shrink-0 items-center justify-center rounded-[10px] bg-navy px-5 py-3 font-display text-[14.5px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
                  >
                    Email {SUPPORT_EMAIL}
                  </a>
                </div>
              </Reveal>
            </>
          )}

          <p className="mt-8 text-center text-[12.5px] leading-[1.6] text-slateink">
            All photos are shared by their owners or created for Modelary. Please do not reuse them
            without permission.
          </p>
        </div>
      </section>
    </>
  );
}