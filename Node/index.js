const express = require("express");
const app = express();
const userrouter = require("./routes/user.route");
const connect = require("./Dbconfig/db.connect");
require("dotenv").config();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use("/", userrouter);

// dashboard
app.get("/myDashboard", (req, res) => {
  res.render("myDashboard");
});

connect();

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
