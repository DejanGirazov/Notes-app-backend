import Project from "../MongoDB/models/projectModel.js";
import Section from "../MongoDB/models/sectionModel.js";
import SectionNote from "../MongoDB/models/sectionNoteModel.js";

export const createProject = async (req, res) => {
  try {
    const { title, description } = req.body;
    const userId = req.user._id;
    const cleanTitle = title?.trim();
    if (!cleanTitle) {
      return res.status(400).json({ error: "Title is required" });
    }
    if (cleanTitle.length > 250) {
      return res.status(400).json({
        error: "Title cannot exceed 250 characters",
      });
    }
    const newProject = new Project({
      user: userId,
      title: cleanTitle,
      description,
    });
    await newProject.save();
    res
      .status(201)
      .json({ message: "Project created successfully", project: newProject });
  } catch (err) {
    console.error("Error creating project:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const getProjects = async (req, res) => {
  try {
    const userId = req.user._id;
    const projects = await Project.find({ user: userId });
    if (projects.length === 0) {
      return res.status(404).json({
        error: "No projects found",
      });
    }
    res.status(200).json({ projects });
  } catch (err) {
    console.error("Error fetching projects:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const getProject = async (req, res) => {
  try {
    const projectId = req.params.id;
    const userId = req.user._id;
    const project = await Project.findOne({ _id: projectId, user: userId });
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.status(200).json({ project });
  } catch (err) {
    console.error("Error fetching project:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const updateProject = async (req, res) => {
  try {
    const projectId = req.params.id;
    const userId = req.user._id;
    const { title, description, pinned, state } = req.body;
    const project = await Project.findOne({ _id: projectId, user: userId });
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          error: "Title cannot be empty",
        });
      }
      project.title = title;
    }
    if (description !== undefined) {
      project.description = description;
    }

    if (pinned !== undefined) {
      project.pinned = pinned;
    }

    if (state !== undefined) {
      project.state = state;
    }
    const updatedProject = await project.save();
    res
      .status(200)
      .json({ message: "Project updated successfully", updatedProject });
  } catch (err) {
    console.error("Error updating project:", err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        error: "Invalid project data",
      });
    }
    res.status(500).json({ error: "Internal server error" });
  }
};
export const deleteProject = async (req, res) => {
  try {
    const projectId = req.params.id;
    const userId = req.user._id;

    const project = await Project.findOne({
      _id: projectId,
      user: userId,
    });

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    const sections = await Section.find({ project: projectId });
    const sectionIds = sections.map((section) => section._id);

    await SectionNote.deleteMany({
      section: { $in: sectionIds },
    });

    await Section.deleteMany({ project: projectId });
    await project.deleteOne();

    return res.status(200).json({
      message: "Project deleted successfully",
    });
  } catch (err) {
    console.error("Error deleting project:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export const searchProjects = async (req, res) => {
  try {
    const userId = req.user._id;
    const { query } = req.query;
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = 20;
    const skip = (page - 1) * limit;
    if (!query || query.trim() === "") {
      return res.status(400).json({ error: "Search query is required" });
    }
    const filter = {
      user: userId,
      $or: [
        { title: { $regex: query.trim(), $options: "i" } },
        { description: { $regex: query.trim(), $options: "i" } },
      ],
    };
    const projects = await Project.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit);
    const totalProjects = await Project.countDocuments(filter);
    return res.status(200).json({
      projects,
      currentPage: page,
      totalPages: Math.ceil(totalProjects / limit),
      totalProjects,
    });
  } catch (err) {
    console.error("Error searching projects:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
