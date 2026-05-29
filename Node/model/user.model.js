const mongoose = require("mongoose");

// USER MODEL
const userschema = new mongoose.Schema({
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
}, { timestamps: true });

const usermodel = mongoose.model("user-collection", userschema);

// SHOPPING LIST MODEL
const shoppingListSchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: true,
    trim: true,
  },
  itemPrice: {
    type: String,
    required: true,
    trim: true,
  },
  itemQuatity: {
    type: String,
    required: true,
    trim: true,
  },
  itemAmount: {
    type: String,
    required: true,
    trim: true,
  },
}, { timestamps: true });

const shoppingListModel = mongoose.model("shopping-list", shoppingListSchema);

// TODO MODEL
const todoSchema = new mongoose.Schema({
  firstValue: {
    type: String,
    trim: true,
    required: true,
  },
  secondValue: {
    type: String,
    trim: true,
    required: true,
  },
}, { timestamps: true });

const todoModel = mongoose.model("Todo_collection", todoSchema);

// EXPORT ALL MODELS
module.exports = {
  usermodel,
  shoppingListModel,
  todoModel
};