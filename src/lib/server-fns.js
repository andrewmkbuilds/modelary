import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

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