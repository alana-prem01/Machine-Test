const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')
dotenv.config()

const authRoutes = require("./routes/authRoutes")

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/auth",authRoutes)

mongoose.connect(process.env.MONGO_URL).then(()=>console.log("MongoDB Connected"))
app.listen(3000,()=>{
    console.log("Server Connected");
})