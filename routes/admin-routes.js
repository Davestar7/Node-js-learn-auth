const express = require('express')
const {adminMiddleware, adminCheck} = require('../middleware/adminMiddleware')
const route = express.Router()

route.get("/welcome", adminMiddleware, adminCheck, (req, res) => {
    const {userId, username, email, role} = req.userInfo
    res.json({
        message : "welcome to home page",
        data : {
            _id : userId,
            username,
            email,
            role
        }
    })
})

module.exports = route