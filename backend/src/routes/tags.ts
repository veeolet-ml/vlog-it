import { Router } from "express";
import { Tag } from "../models/Tag.ts";

export const tagsRouter = Router();

tagsRouter.get("/", async (req, res) => {
  const { q } = req.query;
  if (q !== undefined && typeof q !== "string") {
    res.status(400).json({ message: "Invalid tag search." });
    return;
  }

  const search = q?.trim();
  const filter = search ? { name: new RegExp(RegExp.escape(search), "i") } : {};

  const tags = await Tag.find(filter).select("name slug").sort({ name: 1 }).lean();
  res.json(tags);
});
