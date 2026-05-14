const express = require('express')
const router = express.Router()
const { createProject, listProjects, createTask } = require('../controllers/projects')
const { aiQuery } = require('../controllers/ai')

router.get('/', listProjects)
router.post('/', createProject)
router.post('/:projectId/tasks', createTask)

router.post('/ai/query', aiQuery)

module.exports = router