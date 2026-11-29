import express, { type Express, type Request, type Response } from "express";
import mongoose from "mongoose";
import { User } from "./models/User.ts";
import { Tag } from "./models/Tag.ts";
import { Vlog } from "./models/Vlog.ts";
import { VlogLike } from "./models/VlogLike.ts";
import { mkdir } from "node:fs/promises";
import { authRouter } from "./routes/auth.ts";
import { tagsRouter } from "./routes/tags.ts";
import { mediaDir, vlogsRouter } from "./routes/vlogs.ts";
import session from "express-session";
import MongoStore from "connect-mongo";

declare module "express-session" {
  interface SessionData {
    userId?: string;
  }
}

const app: Express = express();
const port = 3000;

app.use(express.json());

const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret) {
  throw new Error("SESSION_SECRET is missing");
}

app.use("/api/tags", tagsRouter);
app.use(
  "/api/media",
  express.static(mediaDir, {
    setHeaders: (res) => res.setHeader("X-Content-Type-Options", "nosniff"),
  }),
);

app.get("/", (_req: Request, res: Response) => {
  res.send("<h1>Hello World!</h1>");
});

try {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error("MONGODB_URI missing");
  }

  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
  });

  app.use(
    session({
      secret: sessionSecret,
      store: MongoStore.create({
        client: mongoose.connection.getClient(),
      }),
      resave: false,
      saveUninitialized: false,
      cookie: {
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      },
    }),
  );
  app.use("/api/auth", authRouter);
  app.use("/api/vlogs", vlogsRouter);

  await Promise.all([User.init(), Tag.init(), Vlog.init(), VlogLike.init()]);

  for (const tag of [
    { name: "IT", slug: "it" },
    { name: "SEDINTA", slug: "sedinta" },
    { name: "Workshop", slug: "workshop" },
    { name: "SPORT", slug: "sport" },
  ]) {
    await Tag.updateOne({ slug: tag.slug }, { $setOnInsert: tag }, { upsert: true });
  }

  await mkdir(mediaDir, { recursive: true });

  app.listen(port, () => {
    console.log(`Connected to MongoDB. Example app listening on port ${port}`);
  });
} catch (error) {
  console.error("Could not connect to MongoDB:", error);
  process.exit(1);
}
