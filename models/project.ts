
import mongoose, { Schema, models, model } from "mongoose";

const ProjectSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    subtitle: String,
    year: String,
    category: String,
    shortDescription: String,
    docxUrl: String,
    coverImage: String,
    gallery: [String],
    technologies: [String],
    githubUrl: String,
    liveUrl: String,
    featured: Boolean,
    order: Number,
    status: String,
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Project =
  models.Project || model("Project", ProjectSchema);

export default Project;
