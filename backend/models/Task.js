const mongoose = require('mongoose')

const TaskSchema = new mongoose.Schema({
    title: String,
    description: String,
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
    assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, default: 'todo' }, // todo, inprogress, review, done
    priority: { type: String, default: 'medium' },
    difficulty: { type: Number, default: 3 },
    estimateHours: Number,
    dueDate: Date,
    createdAt: { type: Date, default: Date.now },
    completedAt: Date
})

module.exports = mongoose.model('Task', TaskSchema)