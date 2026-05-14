const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    roles: [String],
    skills: [String],
    availability: { type: Number, default: 1 },
    createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('User', UserSchema)