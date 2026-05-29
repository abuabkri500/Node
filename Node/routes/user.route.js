const express = require("express");
const userrouter = express.Router();
const {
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
} = require("../controller/user.controller");

userrouter.get("/", getLandingpage);
userrouter.get("/signup", getSignup);
userrouter.post("/signup", postSignup);
userrouter.get("/login", getLogin);
userrouter.post("/login", postLogin);
userrouter.get("/shoppinglist", getShoppingList);
userrouter.post("/shoppinglist", postShoppingList);
userrouter.get("/todo", getTodo);
userrouter.post("/todo", postTodo);
userrouter.post("/todo/delete/:id", postTodoDelete);
userrouter.get("/todo/edit/:id", getTodoEdit);
userrouter.post("/todo/update/:id", postTodoUpdate);

module.exports = userrouter;
