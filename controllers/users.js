const User = require("../models/user.js");


// Render Signup Page
module.exports.renderSignupForm = (req, res) => {

    res.render("users/signup.ejs");
};


// Register New User
module.exports.signup = async (req, res, next) => {

    try {

        const {
            username,
            email,
            password
        } = req.body;

        const existingEmail = await User.findOne({
            email
        });

        if (existingEmail) {

            req.flash(
                "error",
                "This email is already registered!"
            );

            return res.redirect("/signup");
        }

        const newUser = new User({
            email,
            username
        });

        const registeredUser = await User.register(
            newUser,
            password
        );

        req.login(registeredUser, (err) => {

            if (err) {
                return next(err);
            }

            req.flash(
                "success",
                "Welcome to StayNest!"
            );

            return res.redirect("/listings");
        });

    } catch (err) {

        if (err.name === "UserExistsError") {

            req.flash(
                "error",
                "This username is already registered!"
            );

            return res.redirect("/signup");
        }

        if (err.code === 11000) {

            req.flash(
                "error",
                "Username or email is already registered!"
            );

            return res.redirect("/signup");
        }

        return next(err);
    }
};


// Render Login Page
module.exports.renderLoginForm = (req, res) => {

    res.render("users/login.ejs");
};


// Login User
module.exports.login = (req, res) => {

    req.flash(
        "success",
        "Welcome back to StayNest!"
    );

    const redirectUrl =
        res.locals.redirectUrl || "/listings";

    return res.redirect(redirectUrl);
};


// Logout User
module.exports.logout = (req, res, next) => {

    req.logout((err) => {

        if (err) {
            return next(err);
        }

        req.flash(
            "success",
            "You have been logged out successfully!"
        );

        return res.redirect("/listings");
    });
};