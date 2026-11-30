import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema({
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 250,
  },
  description: {
    type: String,
    default: "",
  },
}, {timestamps: true});

const Section = mongoose.model("Section", sectionSchema);
export default Section;