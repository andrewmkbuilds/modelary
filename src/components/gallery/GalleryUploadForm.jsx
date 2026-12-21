import { useEffect, useRef, useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { createGalleryPhoto } from "@/lib/server-fns";
import { GALLERY_CATEGORIES } from "@/lib/gallery";
import { optimiseImage } from "@/lib/optimiseImage";

const fieldClass =
  "w-full rounded-[10px] border border-hairline bg-white px-3.5 py-2.5 text-[14.5px] text-navy placeholder:text-slateink focus:border-navy/30 focus:outline-none";
const labelClass =
  "mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-slateink";

const emptyFields = {
  title: "",
  model_name: "",
  category: GALLERY_CATEGORIES[0],
  scale: "",
  condition: "",
  credit: "",
  description: "",
};

export default function GalleryUploadForm({ onCreated }) {
  const [fields, setFields] = useState(emptyFields);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [licence, setLicence] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const update = (key) => (event) => setFields((prev) => ({ ...prev, [key]: event.target.value }));

  function handleFile(event) {
    const next = event.target.files?.[0] ?? null;
    setError("");
    if (next && next.size > 15 * 1024 * 1024) {
      setError("That image is larger than 15 MB. Please choose a smaller file.");
      event.target.value = "";
      setFile(null);
      return;
    }
    setFile(next);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;
    if (!file) {
      setError("Please choose a photo to upload.");
      return;
    }
    if (!licence) {
      setError("Please confirm you have permission to share this photo.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const optimised = await optimiseImage(file);
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file: optimised });
      await createGalleryPhoto({ data: { ...fields, image_url: file_url } });
      setFields(emptyFields);
      setFile(null);
      setLicence(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
      toast.success("Photo added to the community gallery");
      onCreated?.();
    } catch (err) {
      setError(err?.message || "That photo could not be uploaded. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[20px] border border-hairline bg-white p-6 shadow-card">
      <h2 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-navy">
        Upload a photo
      </h2>

      <div className="mt-5">
        <label htmlFor="gallery-file" className={labelClass}>
          Photo
        </label>
        <input
          ref={fileInputRef}
          id="gallery-file"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleFile}
          className="block w-full cursor-pointer rounded-[10px] border border-dashed border-hairline bg-studio px-3.5 py-3 text-[13.5px] text-slateink file:mr-3 file:rounded-lg file:border-0 file:bg-navy file:px-3 file:py-1.5 file:font-display file:text-[13px] file:font-medium file:text-white"
        />
        <p className="mt-1.5 text-[12px] leading-[1.5] text-slateink">
          JPEG, PNG, WebP or GIF up to 15 MB. Large photos are resized and compressed automatically.
        </p>
        {preview && (
          <div className="mt-3 overflow-hidden rounded-[14px] border border-hairline bg-studio">
            <img
              src={preview}
              alt="Selected photo preview"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="gallery-title" className={labelClass}>
            Title
          </label>
          <input
            id="gallery-title"
            required
            maxLength={80}
            value={fields.title}
            onChange={update("title")}
            placeholder="e.g. 1969 Camaro SS"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="gallery-model" className={labelClass}>
            Model name
          </label>
          <input
            id="gallery-model"
            maxLength={80}
            value={fields.model_name}
            onChange={update("model_name")}
            placeholder="e.g. Chevrolet Camaro"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="gallery-category" className={labelClass}>
            Category
          </label>
          <select
            id="gallery-category"
            value={fields.category}
            onChange={update("category")}
            className={fieldClass}
          >
            {GALLERY_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="gallery-scale" className={labelClass}>
            Scale
          </label>
          <input
            id="gallery-scale"
            maxLength={20}
            value={fields.scale}
            onChange={update("scale")}
            placeholder="e.g. 1:18"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="gallery-condition" className={labelClass}>
            Condition
          </label>
          <input
            id="gallery-condition"
            maxLength={40}
            value={fields.condition}
            onChange={update("condition")}
            placeholder="e.g. Mint in box"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="gallery-credit" className={labelClass}>
            Photo credit
          </label>
          <input
            id="gallery-credit"
            maxLength={80}
            value={fields.credit}
            onChange={update("credit")}
            placeholder="e.g. Your name"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="gallery-description" className={labelClass}>
          Caption
        </label>
        <textarea
          id="gallery-description"
          rows={3}
          maxLength={400}
          value={fields.description}
          onChange={update("description")}
          placeholder="A short note about this model"
          className={`${fieldClass} resize-none`}
        />
      </div>

      <label className="mt-5 flex items-start gap-3 text-[13px] leading-[1.55] text-slateink">
        <input
          type="checkbox"
          checked={licence}
          onChange={(event) => setLicence(event.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-hairline accent-navy"
        />
        <span>
          I own this photo or have permission to share it, and I agree that Modelary may display it
          publicly in the community gallery.
        </span>
      </label>

      {error && (
        <p role="alert" className="mt-3 text-[13px] text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-[10px] bg-navy px-5 py-3 font-display text-[14.5px] font-medium text-white transition-opacity disabled:opacity-60"
      >
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
        {saving ? "Uploading" : "Publish to gallery"}
      </button>
    </form>
  );
}