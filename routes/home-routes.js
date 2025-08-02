const express = require('express')
const middleware = require('../middleware/auth-middleware')
const router = express.Router()

router.get("/welcome", middleware, (req, res) => {

    const {username, userId, role} = req.userInfo
    res.json({
        message : "welcome to home page",
        user : {
            userId,
            username,
            role,
        }
    })
})

module.exports = router