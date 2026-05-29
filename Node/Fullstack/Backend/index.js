const express = require("express")
const app = express()
const env = require("dotenv").config()
const connect = require("./db.connect.js/db.connect")


const userrouter = require("./route/user.route")
 
app.use(express.json())
app.use("/", userrouter)


connect()
const port = 3009
app.listen(port, ()=>{
    console.log(`app started at port ${port}`);
    
})