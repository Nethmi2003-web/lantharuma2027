import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import authRoutes from './routes/authRoutes.js'
import contentRoutes from './routes/contentRoutes.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || true, credentials: true }))
app.use(express.json({ limit: '25mb' }))
app.use(express.urlencoded({ extended: true, limit: '25mb' }))
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'))

app.get('/api/health', (req, res) => res.json({ success: true, message: 'API is running' }))

app.use('/api/auth', authRoutes)
app.use('/api/content', contentRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
