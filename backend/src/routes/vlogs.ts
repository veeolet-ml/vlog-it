import { randomUUID } from "node:crypto";
import { rename, rm } from "node:fs/promises";
import { join, resolve } from "node:path";
import { Router, type RequestHandler } from "express";
import { fileTypeFromFile } from "file-type";
import multer from "multer";
import { z } from "zod";
import { Vlog } from "../models/Vlog.ts";
import { Tag } from "../models/Tag.ts";
import { VlogLike } from "../models/VlogLike.ts";
import { isObjectIdOrHexString, type Types } from "mongoose";

type VlogTag = {
  _id: Types.ObjectId;
  name: string;
  slug: string;
};

const uploadDir = resolve("uploads");
export const mediaDir = join(uploadDir, "media");
export const vlogsRouter = Router();

const createVlogSchema = z.object({
  title: z.string().trim().min(1, "Enter a title.").max(120),
  description: z.string().trim().min(1, "Enter a description").max(4000),
});

const receiveUploads = multer({
  dest: join(uploadDir, "incoming"),
  limits: { files: 2, fields: 3, fileSize: 50 * 1024 * 1024 },
}).fields([
  { name: "video", maxCount: 1 },
  { name: "thumbnail", maxCount: 1 },
]);

const changeLike: RequestHandler<{ id: string }> = async (req, res) => {
  const userId = req.session.userId;
  const { id } = req.params;
  if (!userId) {
    res.sendStatus(401);
    return;
  }

  if (!isObjectIdOrHexString(id)) {
    res.status(400).json({ message: "Invalid vlog ID." });
    return;
  }

  if (!(await Vlog.exists({ _id: id }))) {
    res.status(404).json({ message: "Vlog not found." });
    return;
  }

  const likedByMe = req.method === "PUT";

  if (likedByMe) {
    try {
      await VlogLike.create({ vlogId: id, userId });
    } catch (error) {
      if (!(error instanceof Error && "code" in error && error.code === 11000)) {
        throw error;
      }
    }
  } else {
    await VlogLike.deleteOne({ vlogId: id, userId });
  }

  const likesCount = await VlogLike.countDocuments({ vlogId: id });
  res.json({ likesCount, likedByMe });
};

vlogsRouter.route("/:id/like").put(changeLike).delete(changeLike);

vlogsRouter.get("/mine", async (req, res) => {
  const authorId = req.session.userId;
  if (!authorId) {
    res.sendStatus(401);
    return;
  }

  const vlogs = await Vlog.find({ authorId })
    .sort({ createdAt: -1, _id: -1 })
    .populate<{ tagIds: VlogTag[] }>("tagIds", "name slug")
    .lean();

  res.set("Cache-Control", "no-store").json(
    vlogs.map(({ tagIds: tags = [], ...vlog }) => ({
      ...vlog,
      tags,
    })),
  );
});

vlogsRouter.post("/", async (req, res) => {
  const authorId = req.session.userId;

  if (!authorId) {
    res.status(401).json({ message: "Please log in to post a vlog." });
    return;
  }

  if (!req.is("multipart/form-data")) {
    res.status(400).json({ message: "Submit the vlog as form data." });
    return;
  }

  try {
    await new Promise<void>((resolve, reject) => {
      receiveUploads(req, res, (error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  } catch (error) {
    const tooLarge = error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE";

    res.status(tooLarge ? 413 : 400).json({
      message: tooLarge ? "Each file must be 50 MiB or smaller." : "Invalid upload",
    });
    return;
  }

  const cleanupPaths = new Set<string>();

  try {
    const files = req.files as Record<string, Express.Multer.File[]> | undefined;
    const video = files?.video?.[0];
    const thumbnail = files?.thumbnail?.[0];

    if (video) cleanupPaths.add(video.path);
    if (thumbnail) cleanupPaths.add(thumbnail.path);

    const parsed = createVlogSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message });
      return;
    }

    let videoExtension: string | undefined;
    let thumbnailExtension: string | undefined;

    if (video) {
      const type = await fileTypeFromFile(video.path).catch(() => undefined);
      if (type?.ext !== "mp4" && type?.ext !== "webm") {
        res.status(400).json({ message: "Choose an MP4 or WebM video." });
        return;
      }

      videoExtension = type.ext;
    }

    if (thumbnail) {
      if (thumbnail.size > 5 * 1024 * 1024) {
        res.status(413).json({ message: "The thumbnail must be 5 MiB or smaller." });
        return;
      }

      const type = await fileTypeFromFile(thumbnail.path).catch(() => undefined);
      if (!type || !["jpg", "png", "webp"].includes(type.ext)) {
        res.status(400).json({ message: "Choose a JPEG, PNG, or WebP thumbnail." });
        return;
      }

      thumbnailExtension = type.ext;
    }

    const publish = async (file: Express.Multer.File, extension: string) => {
      const filename = `${randomUUID()}.${extension}`;
      const destination = join(mediaDir, filename);

      await rename(file.path, destination);
      cleanupPaths.delete(file.path);
      cleanupPaths.add(destination);
      return `/api/media/${filename}`;
    };

    let submittedTags: unknown = [];

    if (req.body.tagIds !== undefined) {
      try {
        if (typeof req.body.tagIds !== "string") {
          res.status(400).json({ message: "Send tagIds as a JSON array." });
          return;
        }
        submittedTags = JSON.parse(req.body.tagIds);
      } catch {
        res.status(400).json({ message: "Send tagIds as a JSON array." });
        return;
      }
    }

    const parsedTags = z.array(z.string().regex(/^[a-f0-9]{24}$/i)).safeParse(submittedTags);

    if (!parsedTags.success) {
      res.status(400).json({ message: "Choose valid tags." });
      return;
    }

    const tagIds = [...new Set(parsedTags.data.map((id) => id.toLowerCase()))];
    const tags = tagIds.length
      ? await Tag.find({ _id: { $in: tagIds } })
          .select("name slug")
          .lean()
      : [];

    if (tags.length !== tagIds.length) {
      res.status(400).json({ message: "One or more selected tags do not exist." });
      return;
    }

    const videoUrl = video && videoExtension ? await publish(video, videoExtension) : undefined;
    const thumbnailUrl =
      thumbnail && thumbnailExtension ? await publish(thumbnail, thumbnailExtension) : undefined;
    const vlog = await Vlog.create({
      ...parsed.data,
      authorId,
      videoUrl,
      thumbnailUrl,
      tagIds,
    });

    cleanupPaths.clear();
    res.status(201).json({ ...vlog.toObject(), tags });
  } catch (error) {
    console.error("Could not post vlog:", error);
    res.status(500).json({ message: "Could not post the vlog. Try again." });
  } finally {
    await Promise.allSettled([...cleanupPaths].map((path) => rm(path, { force: true })));
  }
});

vlogsRouter.get("/:id", async (req, res) => {
  const { id } = req.params;
  if (!isObjectIdOrHexString(id)) {
    res.status(400).json({ message: "Invalid vlog ID." });
    return;
  }

  const vlog = await Vlog.findById(id)
    .select("title description videoUrl thumbnailUrl tagIds")
    .populate("tagIds", "name slug")
    .lean();

  if (!vlog) {
    res.status(404).json({
      message: "Vlog not found.",
    });
    return;
  }

  const userId = req.session.userId;
  const [likesCount, myLike] = await Promise.all([
    VlogLike.countDocuments({ vlogId: id }),
    userId ? VlogLike.exists({ vlogId: id, userId }) : null,
  ]);

  const { tagIds: tags = [], ...details } = vlog;
  res
    .set("Cache-Control", "no-store")
    .json({ ...details, tags, likesCount, likedByMe: Boolean(myLike) });
});
