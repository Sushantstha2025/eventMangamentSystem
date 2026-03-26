const express = require("express");
const app = express();

const session = require("express-session")
const flash = require("connect-flash")

const path = require("path");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/authRoutes");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// flash card messages
app.use(session({
  secret: "shhhhhhhhh",
  resave: false,
  saveUninitialized: false
}))
app.use(flash())

app.use((req, res, next)=>{
  res.locals.error = req.flash('error')
  next()
})

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");

// Routes
app.use("/", authRoutes);

app.listen(3000, function () {
  console.log("working");
});