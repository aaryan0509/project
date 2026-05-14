const Project = require('../models/Project')
const Task = require('../models/Task')

exports.createProject = async(req, res) => {
    try {
        const p = await Project.create(req.body)
        res.json(p)
    } catch (err) { res.status(500).json({ message: err.message }) }
}

exports.listProjects = async(req, res) => {
    try {
        const p = await Project.find().limit(50)
        res.json(p)
    } catch (err) { res.status(500).json({ message: err.message }) }
}

exports.createTask = async(req, res) => {
    try {
        const { projectId } = req.params
        const t = await Task.create({...req.body, project: projectId })
        res.json(t)
    } catch (err) { res.status(500).json({ message: err.message }) }
}