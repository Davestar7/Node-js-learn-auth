require('dotenv').config()
const express = require('express')
const app = express()
const DBconnection = require('./database/db')
const authroutes = require('./routes/auth-routes')
const homeRoutes = require('./routes/home-routes')
const adminRoutes = require('./routes/admin-routes')
const imageRoute = require("./routes/imageRoutes")

app.use(express.json())
DBconnection()

app.use("/api/home", homeRoutes)
app.use("/api/auth", authroutes)
app.use("/api/admin", adminRoutes)
app.use("/api/image", imageRoute)

const port = process.env.PORT;

app.listen(port, () => {
    console.log(`server running at port ${port}`)
})