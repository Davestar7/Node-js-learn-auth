const jwt = require('jsonwebtoken')

const middleware = (req, res, next) => {
    const authheader = req.headers['authorization'];
    
    const token = authheader && authheader.split(" ")[1]

    if (!token) {
        return res.status(401).json({
            message : 'access denied please login'
        })
    }

    try {
        const decodedtoken = jwt.verify(token, process.env.JWT_TOKEN)

        req.userInfo = decodedtoken
        next()
    } catch (error) {
        res.status(401).json({
            message : "something went wong relogin again"
        })
    }

}

module.exports = middleware