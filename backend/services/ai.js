const axios = require('axios')

const OPENAI_KEY = process.env.OPENAI_API_KEY

async function callOpenAI(prompt) {
    if (!OPENAI_KEY) return { text: 'OpenAI key not configured. Set OPENAI_API_KEY.' }
    const res = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }]
    }, { headers: { Authorization: `Bearer ${OPENAI_KEY}` } })
    return res.data
}

module.exports = {
    query: async({ prompt, type }) => {
        // type can be: summary, assign, predict, reminders
        if (type === 'summary') {
            const result = await callOpenAI(`Summarize meeting notes:\n${prompt}\nProvide concise bullets and action items.`)
            return result
        }
        if (type === 'assign') {
            const result = await callOpenAI(`Given tasks and team data, suggest assignments:\n${prompt}`)
            return result
        }
        if (type === 'predict') {
            // lightweight heuristic prediction stub
            return { text: 'Prediction stub: analyze overdue tasks and workload to estimate risk score.' }
        }
        return { text: 'Unknown AI action' }
    }
}