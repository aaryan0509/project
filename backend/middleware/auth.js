const jwt = require('jsonwebtoken')

module.exports = function(req, res, next) {
    const header = req.headers.authorization
    if (!header) return res.status(401).json({ message: 'Missing auth' })
    const token = header.split(' ')[1]
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret')
        req.userId = decoded.id
        next()
    } catch (err) { res.status(401).json({ message: 'Invalid token' }) }
}