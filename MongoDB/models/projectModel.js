import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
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
  pinned: {
    type: Boolean,
    default: false,
  },
  state: {
    type: String,
    enum: ["active", "paused", "completed"],
    required: true,
    default: "active",
  },

},
{timestamps: true});

const Project = mongoose.model("Project", projectSchema);
export default Project;
