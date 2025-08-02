const user = require('../models/user')
const bcryptjs = require('bcryptjs')
const jwt = require('jsonwebtoken')

const registerUser = async(req, res) => {
    try {
        const {username, email, password, role} = req.body
        // check if username and email exist
        const checkIfExsisting = await user.findOne({$or: [{username}, {email}]})
        if (checkIfExsisting) {
            return res.status(400).json({
                success: false,
                message : "email or password already exist"
            })
        } else {
            const salt = await bcryptjs.genSalt()
            const hash = await bcryptjs.hash(password, salt)
            const register = await user.create({
                username,
                email,
                password : hash,
                role : role || 'user'
            })

            res.status(200).json({
                success : true,
                message : 'user registered successfully',
                data : register
            })
        }

    } catch (error) {
        res.status(500).json({
            success : false,
            message: 'error occoured:',
            data : error
        })
    }
}

const loginUser = async(req, res) => {
     try {
        const {username, password} = req.body
        const checkUser = await user.findOne({username})

        if (!checkUser) {
            return res.status(400).json({
                success : false,
                message : 'invalid details'
            })
        }

        const comparePassword = await bcryptjs.compare(password, checkUser.password)

        if (!comparePassword) {
            return res.status(400).json({
                success : false,
                message : "invalid detail's"
            })
        }
        
        const proccessToken = jwt.sign({
            userId : checkUser._id,
            username : checkUser.username,
            role : checkUser.role,
            email : checkUser.email
        }, process.env.JWT_TOKEN, {
            expiresIn : '20m'
        })

        res.status(200).json({
            success : true,
            message : 'login successfully',
            proccessToken
        })

    } catch (error) {
        res.status(500).json({
            success : false,
            message: 'error occoured',
            error
        })
    }
}

const changePassword = async(req, res) => {
    try {
        const {newPassword, oldPassword} = req.body
        const userId = req.userInfo.userId;
        console.log(userId, oldPassword)

        const checkUser = await user.findById(userId)
        
        if (!checkUser) {
            return res.status(404).json({
                status : false,
                message : 'password incorret'
            })
        }
        const StoredPassword = checkUser.password

        const comfirmPassword = await bcryptjs.compare(oldPassword, StoredPassword)
        
        if (!comfirmPassword) {
            return res.status(404).json({
                status : false,
                message : "incorrect password"
            })
        }

        const salt = await bcryptjs.genSalt(10)
        const hashedPassword = await bcryptjs.hash(newPassword, salt)

        checkUser.password = hashedPassword
        await checkUser.save()
        res.status(200).json({
            status : true,
            message : 'password reset successfully'
        })
    } catch (error) {
        res.status(500).json({
            status : false,
            message : 'error occured reseting password',
            data : error
        })
    }

}

module.exports = {registerUser, loginUser, changePassword}