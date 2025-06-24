const express = require('express')
const cors = require('cors')

const connectDB = require('./config/db')
const config = require('./config/config')
const authRouter = require('./routes/authRoutes')
const bookRouter = require('./routes/bookRouter')
const protectRoute = require('./middleware/authMiddleware')
const jobs = require('./config/cron')

const app = express()

jobs.start()
app.use(express.json())
app.use(cors())

app.use('/api/auth', authRouter)
app.use('/api/books', protectRoute, bookRouter)

app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
    connectDB()
})
