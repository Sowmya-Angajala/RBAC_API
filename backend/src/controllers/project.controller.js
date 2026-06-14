const Project = require("../models/Project");

exports.getProjects = async (
  req,
  res
) => {
  const projects =
    await Project.find().populate(
      "owner",
      "name email role"
    );

  res.json(projects);
};

exports.createProject = async (
  req,
  res
) => {
  const project =
    await Project.create({
      ...req.body,
      owner: req.user.id,
    });

  res.status(201).json(project);
};

exports.updateProject = async (
  req,
  res
) => {
  const project =
    await Project.findById(
      req.params.id
    );

  if (!project)
    return res.status(404).json({
      message: "Project not found",
    });

  if (
    req.user.role !== "ADMIN" &&
    project.owner.toString() !==
      req.user.id
  ) {
    return res.status(403).json({
      message: "Forbidden",
    });
  }

  const updated =
    await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

  res.json(updated);
};

exports.deleteProject = async (
  req,
  res
) => {
  await Project.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "Project deleted",
  });
};