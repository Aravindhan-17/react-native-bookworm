const jwt = require('jsonwebtoken')
const User = require('../models/userModel')
const { jwtSecret } = require('../config/config')

const protectRoute = async (req, res, next) => {
    try {
        const authHeader = req.header('Authorization')
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: "No authentication token, access denied" })
        }

        const token = authHeader.replace('Bearer ', '')
        const decoded = jwt.verify(token, jwtSecret)

        const user = await User.findById(decoded.userId).select("-password")

        if (!user) {
            return res.status(401).json({ message: "Token is not valid" })
        }

        req.user = user
        next()
    } catch (error) {
        console.error('Error:', error.message)
        res.status(401).json({ message: "Token is not valid" })
    }
}

module.exports = protectRoute
