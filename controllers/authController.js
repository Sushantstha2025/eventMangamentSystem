const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const userModel = require("../models/user");

// Home
exports.getHome = (req, res) => {
    res.render("index", {user: req.user});
};

// Register page
exports.getRegister = (req, res) => {
    res.render("register");
};

// Register logic when form submitted
exports.postRegister = async (req, res) => {
    try {
        // match the form input
        let { username, email, password, confirmPassword } = req.body;

        // 1. Password Confirmation Check
        if (password !== confirmPassword) {
            return res.status(400).send("Passwords do not match");
        }

        // 2. Check if user already exists (by email OR username)
        let existingUser = await userModel.findOne({ 
            $or: [{ email: email }, { username: username }] 
        });

        if (existingUser) {
            return res.send("User already exists with that email or username");
        }

        // 3. Hash Password using bcrypt
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        // 4. Create User
        let user = await userModel.create({
            username,
            email,
            password: hash,
        });

        // 5. Generate Token
        let token = jwt.sign(
            { email: email, userId: user._id },
            "shhhhhhhhh" // secret key for signing 
        );

        res.cookie("token", token);
        res.redirect("/login");

    } catch (err) {
        console.error(err);
        res.status(500).send("Error creating user");
    }
};

// Login page
exports.getLogin = (req, res) => {
    res.render("login");
};

// Login logic
exports.postLogin = async (req, res) => {
    try {
        // calling the input "identifier" to be flexible
        let { username: identifier, password } = req.body;

        // 1. Find user by either email or username
        let user = await userModel.findOne({
            $or: [{ email: identifier }, { username: identifier }]
        });

        if (!user) {
            req.flash("error", "User does not exist. Please try again!")
            res.redirect("/login")
        }

        // 2. Compare Password
        const result = await bcrypt.compare(password, user.password);
        
        if (result) {
            let token = jwt.sign(
                { email: user.email, userId: user._id },
                "shhhhhhhhh"
            );

            res.cookie("token", token);
            res.status(200).redirect("/");
        } else {
            req.flash("error", "Invalid credentials. Please try again.")
            res.redirect("/login")
        }

    } catch (err) {
        console.error(err);
        req.flash("error", "Something went wrong. Please try again")
        res.redirect("/login")
    }
};

// Logout
exports.logout = (req, res) => {
    res.cookie("token", "");
    res.redirect("/login");
};