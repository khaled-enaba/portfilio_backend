const Project = require("../models/projects");

class ProjectService {
  async getAll() {
    return await Project.find().sort({ createdAt: -1 });
  }

  async getById(id) {
    return await Project.findById(id);
  }

  async create(data) {
    const project = new Project(data);
    return await project.save();
  }

  async update(id, data) {
    return await Project.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return await Project.findByIdAndDelete(id);
  }
}

module.exports = new ProjectService();