const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken") 

const userschema = mongoose.Schema(
  {
    username: {
      type: String,
      trim: true,
      required: true,
    },
    email: {
      type: String,
      trim: true,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      trim: true,
      required: true,
    },
    profilePicture: {
      type: String,
    },
  },
  {
    timestart: true,
  }
);

// userschema.pre("save", async function (next) {
//   try {
//     const hashed = await bcrypt.hash(this.password, 10)
//   this.password = hashed
//   next()
//   } catch (error) {
//     console.log(error);
//   }
// })

const usermodel = mongoose.model("user-collection", userschema);

module.exports = usermodel
