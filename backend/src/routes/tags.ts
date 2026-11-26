import { Router } from "express";
import { Tag } from "../models/Tag.ts";

export const tagsRouter = Router();

tagsRouter.get("/", async (_req, res) => {
  const tags = await Tag.find().select("name slug").sort({ name: 1 }).lean();
  res.json(tags);
});
