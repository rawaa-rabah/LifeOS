const Project = require("../models/Project");

// GET /api/projects
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/projects/:id
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.userId });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST /api/projects
const createProject = async (req, res) => {
  try {
    const { name, description, color } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Project name is required" });
    }

    const project = await Project.create({
      userId: req.userId,
      name: name.trim(),
      description: description?.trim() || "",
      color: color || "#2563eb",
      sections: [],
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE /api/projects/:id
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.status(200).json({ message: "Project deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST /api/projects/:id/sections

const addSection = async (req, res) => {
  try {
    const { title, description, deadline } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Section title is required" });
    }

    const project = await Project.findOne({ _id: req.params.id, userId: req.userId });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    project.sections.push({
      title: title.trim(),
      description: description?.trim() || "",
      deadline: deadline || null,
      completed: false,
    });

    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PATCH /api/projects/:id/sections/:sectionId
const toggleSection = async (req, res) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.userId });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const section = project.sections.id(req.params.sectionId);

    if (!section) {
      return res.status(404).json({ message: "Section not found" });
    }

    section.completed = !section.completed;
    await project.save();

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE /api/projects/:id/sections/:sectionId
const deleteSection = async (req, res) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.userId });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    project.sections = project.sections.filter(
      (s) => s._id.toString() !== req.params.sectionId
    );

    await project.save();
    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  deleteProject,
  addSection,
  toggleSection,
  deleteSection,
};