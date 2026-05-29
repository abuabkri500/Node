const {Signup, Login}= require("../controller/user.controller")
const express = require("express")
const userrouter = express.Router()


userrouter.post("/signup", Signup)
userrouter.post("/login", Login)
// userrouter.get("/signup", Signup)
// userrouter.get("/login ", Login)

module.exports = userrouter