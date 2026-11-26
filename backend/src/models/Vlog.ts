import { Schema, model } from "mongoose";
const vlogSchema = new Schema(
  {
    authorId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    tagIds: [{ type: Schema.Types.ObjectId, ref: "Tag" }],
    videoUrl: String,
    thumbnailUrl: String,
  },
  { timestamps: true },
);

export const Vlog = model("Vlog", vlogSchema, "vlogs");
