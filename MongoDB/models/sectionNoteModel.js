import mongoose from "mongoose";

const sectionNoteSchema = new mongoose.Schema(
  {
    section: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Section",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 250,
    },
    type: {
      type: String,
      enum: [
        "overview",
        "implementation",
        "details",
        "problems",
        "testing",
        "to do",
        "note",
      ],
      default: "note"
    },
    content: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

const SectionNote = mongoose.model("SectionNote", sectionNoteSchema);
export default SectionNote;
