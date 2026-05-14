require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const rateLimit = require('express-rate-limit')

const authRoutes = require('./routes/auth')
const projectRoutes = require('./routes/projects')

const app = express()

app.use(express.json())
app.use(cors())

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 })
app.use(limiter)

app.use('/api/auth', authRoutes)
app.use('/api/projects', projectRoutes)

const PORT = process.env.PORT || 4000
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/ai-coordinator'

mongoose.connect(MONGO).then(() => {
    console.log('Mongo connected')
    app.listen(PORT, () => console.log('Server running on', PORT))
}).catch(err => {
    console.error('Mongo error', err)
    app.listen(PORT, () => console.log('Server running without DB on', PORT))
})