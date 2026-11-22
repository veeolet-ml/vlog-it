import bcrypt from "bcrypt";
import { Router } from "express";
import { User } from "../models/User.ts";
import { z } from "zod";

export const authRouter = Router();

const registerSchema = z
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

authRouter.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      message: parsed.error.issues[0]?.message ?? "Invalid registration details.",
    });
    return;
  }

  const { fullName, phone, email, password } = parsed.data;

  try {
    const passwordHash = await bcrypt.hash(password, 12);

    await User.create({
      fullName,
      phone,
      email,
      passwordHash,
    });

    res.status(201).json({ message: "Account created." });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === 11000) {
      res.status(409).json({ message: "An account with that email already exists." });
      return;
    }
    res.status(500).json({ message: "Could not create the account." });
  }
});
