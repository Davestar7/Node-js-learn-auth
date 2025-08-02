// const express = rerquire('express')
const mongoose = require('mongoose')

const schema = new mongoose.Schema({
    username : {
        type : String,
        required : true,
        unique : true,
        trim : true
    },
    email : {
        type : String,
        required : true,
        trim : true,
        unique : true,
        lowercase : true
    },
    password : {
        type : String,
        requied : true
    },
    role : {
        type : String,
        enum : ['user', 'admin'],
        default : "user"
    }
}, {timestamps : true})

module.exports = mongoose.model("AuthUser", schema)
