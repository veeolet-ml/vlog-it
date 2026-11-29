import { Schema, model } from "mongoose";

const vlogLikeSchema = new Schema(
  {
    vlogId: { type: Schema.Types.ObjectId, ref: "Vlog", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

vlogLikeSchema.index({ vlogId: 1, userId: 1 }, { unique: true });

export const VlogLike = model("VlogLike", vlogLikeSchema, "vlogLikes");
