import express, { type Express, type Request, type Response } from "express";
import mongoose from "mongoose";
import { User } from "./models/User.ts";
import { authRouter } from "./routes/auth.ts";

const app: Express = express();
const port = 3000;

app.use(express.json());
app.use("/api/auth", authRouter);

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

  await User.init();

  app.listen(port, () => {
    console.log(`Connected to MongoDB. Example app listening on port ${port}`);
  });
} catch (error) {
  console.error("Could not connect to MongoDB:", error);
  process.exit(1);
}
