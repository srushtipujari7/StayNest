const express = require("express");
const router = express.Router();

const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync.js");

const {
    isLoggedIn,
    saveRedirectUrl,
    validateSignup,
    validateLogin
} = require("../middleware.js");

const userController = require("../controllers/users.js");


// Signup
router.route("/signup")

    .get(userController.renderSignupForm)

    .post(
        validateSignup,
        wrapAsync(userController.signup)
    );


// Login
router.route("/login")

    .get(userController.renderLoginForm)

    .post(
        validateLogin,
        saveRedirectUrl,
        passport.authenticate("local", {
            failureRedirect: "/login",
            failureFlash: true
        }),
        userController.login
    );


// Logout
router.post(
    "/logout",
    isLoggedIn,
    userController.logout
);


module.exports = router;