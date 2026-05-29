const { usermodel, shoppingListModel, todoModel } = require("../model/user.model.js");
let errormessage;

// Landing Page
const getLandingpage = (req, res) => {
  res.render("index", { name: "shola" });
};

// Signup
const getSignup = (req, res) => {
  res.render("signup", { errormessage });
};

const postSignup = async (req, res) => {
  try {
    const { username, email, password, confirm_password } = req.body;
    if (!username || !email || !password || !confirm_password) {
      errormessage = "All fields are mandatory";
      return res.redirect("/signup");
    }
    if (password !== confirm_password) {
      errormessage = "Passwords do not match";
      return res.redirect("/signup");
    }
    const existingUser = await usermodel.findOne({ email });
    if (existingUser) {
      errormessage = "User with this email already exists";
      return res.redirect("/signup");
    }
    await usermodel.create({ username, email, password });
    return res.redirect("/login");
  } catch (error) {
    console.log("Signup Error:", error);
    res.redirect("/signup");
  }
};

// Login
const getLogin = (req, res) => {
  res.render("login");
};

const postLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await usermodel.findOne({ email });
    if (user && user.password === password) {
      return res.redirect("/myDashboard");
    } else {
      return res.redirect("/login");
    }
  } catch (error) {
    console.log("Login Error:", error);
    res.redirect("/login");
  }
};

// Shopping List
const postShoppingList = async (req, res) => {
  try {
    const { itemName, itemPrice, itemQuatity, itemAmount } = req.body;
    await shoppingListModel.create({ itemName, itemPrice, itemQuatity, itemAmount });
    res.redirect("/shoppinglist");
  } catch (error) {
    console.log("Shopping List Error:", error);
    res.redirect("/shoppinglist");
  }
};

const getShoppingList = async (req, res) => {
  try {
    const list = await shoppingListModel.find();
    res.render("shopping-list", { list });
  } catch (error) {
    res.render("shopping-list", { list: [] });
  }
};

// TODO
const getTodo = async (req, res) => {
  try {
    const todo = await todoModel.find();
    res.render("todo", { todo });
  } catch (error) {
    res.render("todo", { todo: [] });
  }
};

const postTodo = async (req, res) => {
  try {
    const { firstValue, secondValue } = req.body;
    if (!firstValue || !secondValue) return res.redirect("/todo");
    await todoModel.create({ firstValue, secondValue });
    res.redirect("/todo");
  } catch (error) {
    res.redirect("/todo");
  }
};

const postTodoDelete = async (req, res) => {
  try {
    const { id } = req.params;
    await todoModel.findByIdAndDelete(id);
    res.redirect("/todo");
  } catch (error) {
    res.redirect("/todo");
  }
};

const getTodoEdit = async (req, res) => {
  try {
    const { id } = req.params;
    const onetodo = await todoModel.findById(id);
    res.render("edit", { onetodo });
  } catch (error) {
    res.redirect("/todo");
  }
};

const postTodoUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    await todoModel.findByIdAndUpdate(id, req.body);
    res.redirect("/todo");
  } catch (error) {
    res.redirect("/todo");
  }
};

module.exports = {
  getLandingpage,
  getSignup,
  postSignup,
  getLogin,
  postLogin,
  postShoppingList,
  getShoppingList,
  getTodo,
  postTodo,
  postTodoDelete,
  getTodoEdit,
  postTodoUpdate,
};
