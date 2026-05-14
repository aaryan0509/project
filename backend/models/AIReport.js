const mongoose = require('mongoose')

const AIReportSchema = new mongoose.Schema({
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
    type: String,
    content: Object,
    createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('AIReport', AIReportSchema)