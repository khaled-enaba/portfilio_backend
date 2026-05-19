const projectService = require("../services/projectService");

class ProjectController {
  async getAll(req, res) {
    try {
      const projects = await projectService.getAll();
      res.status(200).json(projects);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  async getById(req, res) {
    try {
      const project = await projectService.getById(req.params.id);
      if (!project) return res.status(404).json({ message: "Project not found" });
      res.status(200).json(project);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  async create(req, res) {
    try {
      const project = await projectService.create(req.body);
      res.status(201).json(project);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  async update(req, res) {
    try {
      const project = await projectService.update(req.params.id, req.body);
      if (!project) return res.status(404).json({ message: "Project not found" });
      res.status(200).json(project);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  async delete(req, res) {
    try {
      const project = await projectService.delete(req.params.id);
      if (!project) return res.status(404).json({ message: "Project not found" });
      res.status(200).json({ message: "Project deleted successfully" });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
}

module.exports = new ProjectController();