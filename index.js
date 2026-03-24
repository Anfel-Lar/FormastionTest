// import express / .env / mongoose
const express = require("express")
require("dotenv").config()
const mongoose = require("mongoose")

// create server
const app = express()

const PORT=process.env.PORT
const MONG_URL = process.env.MONG_URL

mongoose.connect(MONG_URL)
.then(()=>{
    console.log("connected")
})
.catch((err)=>{
    console.log("Error"+ err)
})

// listen to the srever
app.listen(PORT,()=>{
    console.log("running")
})