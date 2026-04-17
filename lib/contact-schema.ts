import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nom trop court (2 caractères minimum)")
    .max(80, "Nom trop long"),
  email: z
    .string()
    .trim()
    .min(1, "Email requis")
    .email("Email invalide"),
  subject: z
    .string()
    .trim()
    .max(120, "Objet trop long")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Message trop court (10 caractères minimum)")
    .max(4000, "Message trop long"),
});

export type ContactInput = z.infer<typeof contactSchema>;
