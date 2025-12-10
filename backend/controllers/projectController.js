const Project = require("../models/Project");

// Create (Admin + Manager)
exports.createProject = async (req, res) => {
    const project = await Project.create({
        ...req.body,
        createdBy: req.user.id
    });
    res.json(project);
};

// Read (All Roles)
exports.getProjects = async (req, res) => {
    const projects = await Project.find();
    res.json(projects);
};

// Update (Admin + Manager)
exports.updateProject = async (req, res) => {
    const project = await Project.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(project);
};

// Delete (Admin Only)
exports.deleteProject = async (req, res) => {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project Deleted" });
};
