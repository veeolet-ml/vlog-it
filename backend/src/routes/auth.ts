import bcrypt from "bcrypt";
import { Router } from "express";
import { User } from "../models/User.ts";
import { registerSchema, loginSchema } from "../forms/auth.ts";
export const authRouter = Router();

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

authRouter.post("/login", async (req, res, next) => {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      message: parsed.error.issues[0]?.message ?? "Invalid login details.",
    });
    return;
  }

  const { email, password } = parsed.data;

  const user = await User.findOne({ email }).select("+passwordHash");

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    res.status(401).json({ message: "Invalid email or password." });
    return;
  }

  const userId = user._id.toString();

  req.session.regenerate((error) => {
    if (error) return next(error);
    req.session.userId = userId;
    req.session.save((error) => {
      if (error) return next(error);

      res.status(204).end();
    });
  });
});

authRouter.post("/logout", (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);

    res.clearCookie("connect.sid", { path: "/" });
    res.status(204).end();
  });
});

authRouter.get("/me", async (req, res) => {
  res.set("Cache-Control", "no-store");

  const { userId } = req.session;
  const user = userId
    ? await User.findById(userId).select("fullName email phone role").lean()
    : null;

  if (!user) {
    res.sendStatus(401);
    return;
  }

  res.json(user);
});
