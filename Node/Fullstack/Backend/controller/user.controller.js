const { res } = require("express");
const usermodel = require("../Model/user.model");
const bcrypt = require("bcryptjs");

const saltRound = 10;
//sign up
const Signup = async (req, res) => {
  try {
    console.log(req.body);
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res
        .status(400)
        .send({ message: "All field are mandatory", status: false });
    }
    const hashed = await bcrypt.hash(password, saltRound);
    console.log(hashed);
    
    const newuser = await usermodel.create({...req.body, password:hashed});
    if (!newuser) {
      return res
        .status(403)
        .send({ message: "Unable to create user", status: false });
    }
    return res
      .status(200)
      .send({ message: "User created successfully", status: true });
  } catch (error) {
    console.log(error);
    if (error.message.includes("password: Cast to number failed")) {
      return res
        .status(500)
        .send({ message: "Password must be a number", status: false });
    }
    if (error.message.includes("E11000 duplicate key error")) {
      return res
        .status(500)
        .send({ message: "User already exist", status: false });
    }
    return res.status(500).send({ message: error.message, status: false });
  }
};

// Login
const Login = async (req, res) => {
  try {
    console.log(req.body);
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .send({ message: "All field are mandatory", status: false });
    }
    const existingUser = await usermodel.findOne({ email });
   const correctPassoword = await bcrypt.compare(password, existingUser.password)
   console.log(correctPassoword);
   
    if (existingUser && existingUser.password == password) {
      return res
        .status(200)
        .send({ message: "User logged in successfully", status: true });
    }
    if (!existingUser || !correctPassoword) {
      return res
        .status(403)
        .send({ message: "Invalid email or password", status: false });
    }
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .send({ message: "Internal server error", status: false });
  }
};

module.exports = { Signup, Login };
