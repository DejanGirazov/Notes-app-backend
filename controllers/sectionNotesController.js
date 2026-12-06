import Section from "../MongoDB/models/sectionModel.js";
import Project from "../MongoDB/models/projectModel.js";
import SectionNote from "../MongoDB/models/sectionNoteModel.js";

export const createNote = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const sectionId = req.params.sectionId;
    const { title, content } = req.body;
    const userId = req.user._id;
    const project = await Project.findOne({
      _id: projectId,
      user: userId,
    });
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    const section = await Section.findOne({
      _id: sectionId,
      project: projectId,
    });
    if (!section) {
      return res.status(404).json({ error: "Section not found" });
    }
    const trimmedTitle = title?.trim();

    if (!trimmedTitle) {
      return res.status(400).json({ error: "Title is required" });
    }

    if (trimmedTitle.length > 250) {
      return res
        .status(400)
        .json({ error: "Title cannot exceed 250 characters" });
    }
    const newNote = new SectionNote({
      section: sectionId,
      title: trimmedTitle,
      content,
    });
    await newNote.save();
    res.status(201).json(newNote);
  } catch (err) {
    console.error("Error updating note:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const getNotes = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const sectionId = req.params.sectionId;
    const userId = req.user._id;
    const project = await Project.findOne({
      _id: projectId,
      user: userId,
    });
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    const section = await Section.findOne({
      _id: sectionId,
      project: projectId,
    });
    if (!section) {
      return res.status(404).json({ error: "Section not found" });
    }
    const notes = await SectionNote.find({ section: sectionId });
    res.status(200).json(notes);
  } catch (err) {
    console.error("Error updating note:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const getNote = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const sectionId = req.params.sectionId;
    const userId = req.user._id;
    const sectionNoteId = req.params.id;
    const project = await Project.findOne({
      _id: projectId,
      user: userId,
    });
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    const section = await Section.findOne({
      _id: sectionId,
      project: projectId,
    });
    if (!section) {
      return res.status(404).json({ error: "Section not found" });
    }

    const note = await SectionNote.findOne({
      _id: sectionNoteId,
      section: sectionId,
    });
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    res.status(200).json(note);
  } catch (err) {
    console.error("Error updating note:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const updateNote = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const sectionId = req.params.sectionId;
    const userId = req.user._id;
    const sectionNoteId = req.params.id;
    const { title, content, type } = req.body;
    const trimmedTitle = title?.trim();
    const project = await Project.findOne({
      _id: projectId,
      user: userId,
    });
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    const section = await Section.findOne({
      _id: sectionId,
      project: projectId,
    });
    if (!section) {
      return res.status(404).json({ error: "Section not found" });
    }
    const note = await SectionNote.findOne({
      _id: sectionNoteId,
      section: sectionId,
    });
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }
    if (title !== undefined) {
      const trimmedTitle = title?.trim();

      if (!trimmedTitle) {
        return res.status(400).json({ error: "Title cannot be empty" });
      }

      if (trimmedTitle.length > 250) {
        return res
          .status(400)
          .json({ error: "Title cannot exceed 250 characters" });
      }

      note.title = trimmedTitle;
    }
    if (content !== undefined) {
      note.content = content;
    }
    if (type !== undefined) {
      note.type = type;
    }
    await note.save();

    res.status(200).json(note);
  } catch (err) {
    console.error("Error updating note:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const deleteNote = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const sectionId = req.params.sectionId;
    const userId = req.user._id;
    const sectionNoteId = req.params.id;
    const project = await Project.findOne({
      _id: projectId,
      user: userId,
    });
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    const section = await Section.findOne({
      _id: sectionId,
      project: projectId,
    });
    if (!section) {
      return res.status(404).json({ error: "Section not found" });
    }
    const note = await SectionNote.findOneAndDelete({
      _id: sectionNoteId,
      section: sectionId,
    });
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }
    res.status(200).json({ message: "Note deleted successfully" });
  } catch (err) {
    console.error("Error updating note:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
