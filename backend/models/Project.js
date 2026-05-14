const mongoose = require('mongoose')

const ProjectSchema = new mongoose.Schema({
    name: String,
    description: String,
    team: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    startDate: Date,
    endDate: Date,
    createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Project', ProjectSchema)