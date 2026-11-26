import { Schema, model } from "mongoose";

const tagSchema = new Schema({
  name: { type: String, required: true, trim: true },
  slug: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
  },
});

export const Tag = model("Tag", tagSchema, "tags");
