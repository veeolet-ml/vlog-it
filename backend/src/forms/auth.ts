import { z } from "zod";

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(1).max(120),
    phone: z
      .string()
      .transform((value) => value.replace(/[\s().-]/g, ""))
      .pipe(z.e164({ error: "Enter a phone number with its country code." })),
    email: z.string().trim().toLowerCase().max(256).pipe(z.email()),
    password: z.string().min(8, "Use at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((body) => body.password === body.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().max(256).pipe(z.email()),
  password: z.string(),
});
