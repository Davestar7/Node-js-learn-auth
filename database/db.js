require('dotenv').config()
const mongoose = require('mongoose')

const connectionToDB = async () => {
    try {
        await mongoose.connect(process.env.MONGOOSE_URI)
        console.log("connected to database successfully!!!")
    } catch (error) {
        console.error("failed to get DataBase check internet connection: ", error);
        process.exit(1)
    }
}

module.exports = connectionToDB