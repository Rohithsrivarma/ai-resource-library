const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 150,
    },
    url: {
      type: String,
      required: [true, "URL is required"],
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["Tool", "Tutorial", "Article", "Paper", "Model", "Dataset", "Other"],
      default: "Other",
    },
    tags: {
      type: [String],
      default: [],
    },
    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    notes: {
      type: String,
      maxlength: 1000,
      default: "",
    },
    isFavorite: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resource", resourceSchema);
