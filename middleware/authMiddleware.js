const jwt = require("jsonwebtoken");

exports.isLoggedIn = (req, res, next) => {
    // 1. Checking if the token exists at all
    // Handles both null, undefined, and empty string ""
    if (!req.cookies || !req.cookies.token) {
        return res.redirect("/login");
    }

    try {
        // 2. Verifying the token
        let data = jwt.verify(req.cookies.token, "shhhhhhhhh");
        
        // 3. Attaching the user data (email, userId) to the request so that user info is attached in each route
        req.user = data;
        
        next();
    } catch (err) {
        // If the token is expired or tampered with, clear it and redirect
        res.cookie("token", ""); 
        return res.redirect("/login");
    }
};