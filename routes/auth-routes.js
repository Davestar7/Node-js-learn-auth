const express = require('express')
const authenticator = require('../middleware/auth-middleware')
const {registerUser, loginUser, changePassword} = require('../controllers/auth-controllers')
const router = express.Router()

router.post('/register', registerUser)
router.post('/login', loginUser)
router.post('/changePassword', authenticator, changePassword)

module.exports = router