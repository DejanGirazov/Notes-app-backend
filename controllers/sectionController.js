import Section from "../MongoDB/models/sectionModel.js";
import Project from "../MongoDB/models/projectModel.js";
import SectionNote from "../MongoDB/models/sectionNoteModel.js";

export const createSection = async (req, res) => {
  try {
    const { title, description } = req.body;
    const projectId = req.params.projectId;
    const userId = req.user._id;

    const project = await Project.findOne({
      _id: projectId,
      user: userId,
    });

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    const cleanTitle = title?.trim();

    if (!cleanTitle) {
      return res.status(400).json({ error: "Title is required" });
    }

    if (cleanTitle.length > 250) {
      return res.status(400).json({
        error: "Title cannot exceed 250 characters",
      });
    }

    const section = new Section({
      project: projectId,
      title: cleanTitle,
      description,
    });

    await section.save();

    return res.status(201).json({
      message: "Section created successfully",
      section,
    });
  } catch (err) {
    console.error("Error creating section:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const getSections = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const userId = req.user._id;
    const project = await Project.findOne({
      _id: projectId,
      user: userId,
    });

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    const sections = await Section.find({ project: projectId });
    res.status(200).json(sections);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error", errorMessage: err.message });
  }
};
export const getSection = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const userId = req.user._id;
    const project = await Project.findOne({
      _id: projectId,
      user: userId,
    });

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    const sectionId = req.params.id;
    const section = await Section.findOne({
      _id: sectionId,
      project: projectId,
    });
    if (!section) {
      return res.status(404).json({ error: "Section not found" });
    }
    res.status(200).json(section);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error", errorMessage: err.message });
  }
};
export const updateSection = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const userId = req.user._id;
    const project = await Project.findOne({
      _id: projectId,
      user: userId,
    });

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    const sectionId = req.params.id;
    const { title, description } = req.body;
    const section = await Section.findOne({
      _id: sectionId,
      project: projectId,
    });
    if (!section) {
      return res.status(404).json({ error: "Section not found" });
    }

    if (title !== undefined) {
      const cleanTitle = title?.trim();

      if (!cleanTitle || cleanTitle.length > 250) {
        return res.status(400).json({ error: "Invalid title" });
      }

      section.title = cleanTitle;
    }

    if (description !== undefined) {
      section.description = description;
    }

    await section.save();

    return res.status(200).json(section);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error", errorMessage: err.message });
  }
};
export const deleteSection = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const sectionId = req.params.id;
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

    await SectionNote.deleteMany({ section: sectionId });
    await section.deleteOne();

    return res.status(200).json({
      message: "Section and its notes deleted successfully",
    });
  } catch (err) {
    console.error("Error deleting section:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const searchSections = async (req, res) => {
  try {
    const userId = req.user._id;
    const projectId = req.params.projectId;
    const { query } = req.query;

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = 20;
    const skip = (page - 1) * limit;

    if (!query || query.trim() === "") {
      return res.status(400).json({ error: "Search query is required" });
    }

    const project = await Project.findOne({
      _id: projectId,
      user: userId,
    });

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    const filter = {
      project: projectId,
      $or: [
        { title: { $regex: query.trim(), $options: "i" } },
        { description: { $regex: query.trim(), $options: "i" } },
      ],
    };

    const sections = await Section.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit);

    const totalSections = await Section.countDocuments(filter);

    return res.status(200).json({
      sections,
      currentPage: page,
      totalPages: Math.ceil(totalSections / limit),
      totalSections,
    });
  } catch (err) {
    console.error("Error searching sections:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};