const express = require("express")
const app = express()
const cors=require("cors")
const mongoose = require("mongoose")
const movieRouter = require("./movie_router")
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://localhost:27017/anil").then(()=>{
    console.log("Connect successfully")
}).catch((err)=>{
    console.log("Error in db")
})

app.use("/movies",movieRouter)

app.listen(3001,()=>{
    console.log("Successfully connected on http://localhost:3001")
})