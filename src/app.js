const express = require('express')
const articlesRouter = require('./routes/articles')
const authRouter = require('./routes/auth')
const { errorHandler } = require('./middlewares/errorHandler')

const app = express()

app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use('/auth', authRouter)
app.use('/', articlesRouter)

app.use(errorHandler)

// IMPORTANTE: no llamamos a app.listen() aquí
// Supertest levanta el servidor internamente en los tests
module.exports = app
