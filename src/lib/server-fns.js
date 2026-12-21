import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { GALLERY_CATEGORIES } from "@/lib/gallery";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const contactSchema = z.object({
  name: z.string().trim().max(80).optional(),
  email: z.string().trim().toLowerCase().max(140).regex(emailPattern),
  topic: z.enum(["General", "Launch notification", "Support", "Press"]),
  message: z.string().trim().min(5).max(2000),
});

export const submitContactMessage = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    await base44.asServiceRole.entities.ContactMessage.create({
      name: data.name || "",
      email: data.email,
      topic: data.topic,
      message: data.message,
      status: "new",
    });
    return { ok: true };
  });

const galleryPhotoSchema = z.object({
  title: z.string().trim().min(2).max(80),
  model_name: z.string().trim().max(80).optional(),
  category: z.enum(GALLERY_CATEGORIES).optional(),
  scale: z.string().trim().max(20).optional(),
  condition: z.string().trim().max(40).optional(),
  description: z.string().trim().max(400).optional(),
  credit: z.string().trim().max(80).optional(),
  image_url: z.string().trim().max(600).regex(/^https:\/\/\S+$/),
});

export const listGalleryPhotos = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const result = await context
    .getBase44()
    .asServiceRole.entities.GalleryPhoto.list({ sort: "-created_date", limit: 100 });
  return Array.isArray(result) ? result : result?.items ?? [];
});

export const createGalleryPhoto = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(galleryPhotoSchema)
  .handler(async ({ data, context }) => {
    if (context.user.role !== "admin") {
      throw Object.assign(new Error("Forbidden"), { status: 403 });
    }
    return context.getBase44().asServiceRole.entities.GalleryPhoto.create({
      title: data.title,
      model_name: data.model_name ?? "",
      category: data.category ?? "Diecast Cars",
      scale: data.scale ?? "",
      condition: data.condition ?? "",
      description: data.description ?? "",
      credit: data.credit ?? "",
      image_url: data.image_url,
    });
  });

export const deleteGalleryPhoto = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ id: z.string().min(1).max(80) }))
  .handler(async ({ data, context }) => {
    if (context.user.role !== "admin") {
      throw Object.assign(new Error("Forbidden"), { status: 403 });
    }
    await context.getBase44().asServiceRole.entities.GalleryPhoto.delete(data.id);
    return { ok: true };
  });