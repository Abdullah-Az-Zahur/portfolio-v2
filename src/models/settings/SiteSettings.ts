import { model, models, Schema } from "mongoose";

const githubSnippetSchema = new Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    path: { type: String, required: true, trim: true },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { _id: false },
);

const siteSettingsSchema = new Schema(
  {
    key: { type: String, unique: true, required: true, default: "site-links" },
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    facebook: { type: String, default: "" },
    youtube: { type: String, default: "" },
    twitter: { type: String, default: "" },
    instagram: { type: String, default: "" },
    resume: { type: String, default: "" },
    cv: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    githubSnippets: { type: [githubSnippetSchema], default: undefined },
  },
  { timestamps: true },
);

export const SiteSettings =
  models.SiteSettings || model("SiteSettings", siteSettingsSchema);
