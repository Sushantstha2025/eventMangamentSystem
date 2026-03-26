const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const { isLoggedIn } = require("../middleware/authMiddleware");

router.get("/", authController.getHome);

//register routes
router.get("/register", authController.getRegister);
router.post("/register", authController.postRegister);

// login routes
router.get("/login", authController.getLogin);
router.post("/login", authController.postLogin);

// logout routes
router.get("/logout", authController.logout);

module.exports = router;