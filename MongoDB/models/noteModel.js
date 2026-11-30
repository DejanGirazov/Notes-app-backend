import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      required: true,
      type: String,
      trim: true,
      maxlength: 250,
    },
    content: {
      type: String,
      default: "",
    },
    pinned: {
      type: Boolean,
      default: false,
    },
    expirationDate: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

const Note = mongoose.model("Note", noteSchema);
export default Note;
