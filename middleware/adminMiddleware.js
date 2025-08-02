const jwt = require('jsonwebtoken')

const adminMiddleware = (req, res, next) => {
    const headtoken = req.headers['authorization']

    const token = headtoken && headtoken.split(" ")[1]

    if(!token) {
        return res.status(400).json({
            message : "token not found"
        })
    }
    
    try {
        const decodedtoken = jwt.verify(token, process.env.JWT_TOKEN)

        req.userInfo = decodedtoken
        next()
    } catch (error) {
        res.status(400).json({
            success : false,
            message : "not verified, try again",
            data : error
        })
    }
}

const adminCheck = (req, res, next) => {
    if (req.userInfo.role != "admin") {
        res.status(403).json({
            success : false,
            message : "you are not an admin user"
        })
    }
    next()
}

module.exports = {adminMiddleware, adminCheck}