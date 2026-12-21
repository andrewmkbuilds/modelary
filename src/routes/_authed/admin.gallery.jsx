import { useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ImageOff, LogOut, Trash2 } from "lucide-react";
import { toast } from "sonner";
import Wordmark from "@/components/site/Wordmark";
import GalleryUploadForm from "@/components/gallery/GalleryUploadForm";
import { Image } from "@/components/ui/image";
import { listGalleryPhotos, deleteGalleryPhoto } from "@/lib/server-fns";
import { useAuth } from "@/lib/AuthContext";

export const Route = createFileRoute("/_authed/admin/gallery")({
  loader: () => listGalleryPhotos(),
  head: () => ({
    meta: [{ title: "Gallery admin — Modelary" }, { name: "robots", content: "noindex" }],
  }),
  component: AdminGalleryPage,
});

function AdminGalleryPage() {
  const { user } = Route.useRouteContext();
  const photos = Route.useLoaderData();
  const router = useRouter();
  const { logout } = useAuth();
  const removePhoto = deleteGalleryPhoto;
  const [removingId, setRemovingId] = useState(null);

  if (user?.role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-studio px-6 text-center">
        <Wordmark />
        <h1 className="mt-6 font-display text-[28px] font-semibold tracking-[-0.03em] text-navy">
          Admin access required
        </h1>
        <p className="mt-3 max-w-[38ch] text-[15px] leading-[1.65] text-slateink">
          The gallery upload area is available to the Modelary admin account only.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-[10px] bg-navy px-5 py-2.5 font-display text-[14px] font-medium text-white"
          >
            Back to website
          </Link>
          <button
            type="button"
            onClick={() => logout()}
            className="inline-flex items-center justify-center rounded-[10px] border border-hairline bg-white px-5 py-2.5 font-display text-[14px] font-medium text-navy"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  async function handleDelete(id) {
    if (removingId) return;
    setRemovingId(id);
    try {
      await removePhoto({ data: { id } });
      toast.success("Photo removed from the gallery");
      await router.invalidate();
    } catch (err) {
      toast.error("That photo could not be removed. Please try again.");
    } finally {
      setRemovingId(null);
    }
  }

  return (
    <div className="min-h-screen bg-studio">
      <header className="border-b border-hairline bg-white">
        <div className="shell flex h-[70px] items-center justify-between gap-4">
          <Link to="/" aria-label="Modelary home">
            <Wordmark />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-navy hover:underline"
            >
              <ArrowLeft className="h-4 w-4" /> View gallery
            </Link>
            <button
              type="button"
              onClick={() => logout()}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-hairline px-3.5 py-2 text-[13.5px] font-medium text-navy transition-colors hover:bg-studio"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="shell py-10 sm:py-14">
        <p className="eyebrow">Gallery admin</p>
        <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,2.8rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-navy">
          Community gallery photos
        </h1>
        <p className="mt-4 max-w-[58ch] text-[15.5px] leading-[1.65] text-slateink">
          Upload photos of models to display on the public gallery page. Photos are resized and
          compressed before upload, then delivered responsively by the image pipeline.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <GalleryUploadForm onCreated={() => router.invalidate()} />
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-navy">
              Published photos ({photos.length})
            </h2>
            {photos.length === 0 ? (
              <div className="mt-4 flex flex-col items-center rounded-[20px] border border-dashed border-hairline bg-white p-10 text-center">
                <ImageOff className="h-5 w-5 text-slateink" />
                <p className="mt-3 text-[14.5px] text-slateink">No photos uploaded yet.</p>
              </div>
            ) : (
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {photos.map((photo) => (
                  <li
                    key={photo.id}
                    className="overflow-hidden rounded-[18px] border border-hairline bg-white"
                  >
                    <div className="relative aspect-[4/3] bg-studio">
                      <Image
                        src={photo.image_url}
                        alt={photo.title}
                        fittingType="fill"
                        className="absolute inset-0 h-full w-full"
                      />
                    </div>
                    <div className="flex items-start justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <p className="truncate font-display text-[15px] font-semibold text-navy">
                          {photo.title}
                        </p>
                        <p className="mt-0.5 truncate text-[12.5px] text-slateink">
                          {[photo.category, photo.scale, photo.credit && `Photo: ${photo.credit}`]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDelete(photo.id)}
                        disabled={removingId === photo.id}
                        aria-label={`Remove ${photo.title}`}
                        className="shrink-0 rounded-lg border border-hairline p-2 text-slateink transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}