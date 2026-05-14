const aiService = require('../services/ai')

exports.aiQuery = async(req, res) => {
    try {
        const { prompt, type } = req.body
        const resp = await aiService.query({ prompt, type })
        res.json(resp)
    } catch (err) { res.status(500).json({ message: err.message }) }
}