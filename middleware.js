const Listing = require("./models/listing.js");
const Review = require("./models/review.js");

const ExpressError = require("./utils/ExpressError.js");

const {
    listingSchema,
    reviewSchema,
    signupSchema,
    loginSchema
} = require("./schema.js");


// 1. Check Authentication
module.exports.isLoggedIn = (req, res, next) => {

    if (!req.isAuthenticated()) {

        // Save only GET page URLs
        if (req.method === "GET") {
            req.session.redirectUrl = req.originalUrl;
        }

        req.flash(
            "error",
            "You must be logged in to continue!"
        );

        return res.redirect("/login");
    }

    next();
};


// 2. Save Safe Redirect URL
module.exports.saveRedirectUrl = (req, res, next) => {

    const redirectUrl = req.session.redirectUrl;

    if (
        typeof redirectUrl === "string" &&
        redirectUrl.startsWith("/") &&
        !redirectUrl.startsWith("//") &&
        !redirectUrl.includes("\\") &&
        !/[\r\n]/.test(redirectUrl)
    ) {
        res.locals.redirectUrl = redirectUrl;
    }

    delete req.session.redirectUrl;

    next();
};


// 3. Check Listing Ownership
module.exports.isOwner = async (req, res, next) => {

    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {

        req.flash("error", "Listing not found!");

        return res.redirect("/listings");
    }

    if (
        !req.user ||
        !listing.owner ||
        !listing.owner.equals(req.user._id)
    ) {

        req.flash(
            "error",
            "You are not authorized to modify this listing!"
        );

        return res.redirect(`/listings/${id}`);
    }

    next();
};


// 4. Validate Listing
module.exports.validateListing = (req, res, next) => {

    const { error, value } = listingSchema.validate(
        req.body,
        { abortEarly: false }
    );

    if (error) {

        const errMsg = error.details
            .map((el) => el.message)
            .join(", ");

        return next(new ExpressError(400, errMsg));
    }

    req.body = value;

    next();
};


// 5. Validate Review
module.exports.validateReview = (req, res, next) => {

    const { error, value } = reviewSchema.validate(
        req.body,
        { abortEarly: false }
    );

    if (error) {

        const errMsg = error.details
            .map((el) => el.message)
            .join(", ");

        return next(new ExpressError(400, errMsg));
    }

    req.body = value;

    next();
};


// 6. Check Review Author
module.exports.isReviewAuthor = async (req, res, next) => {

    const { id, reviewId } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {

        req.flash("error", "Listing not found!");

        return res.redirect("/listings");
    }

    const review = await Review.findById(reviewId);

    const belongsToListing = listing.reviews.some(
        (reviewObjectId) =>
            reviewObjectId.equals(reviewId)
    );

    if (!review || !belongsToListing) {

        req.flash("error", "Review not found!");

        return res.redirect(`/listings/${id}`);
    }

    if (
        !req.user ||
        !review.author ||
        !review.author.equals(req.user._id)
    ) {

        req.flash(
            "error",
            "You are not authorized to delete this review!"
        );

        return res.redirect(`/listings/${id}`);
    }

    next();
};


// 7. Validate Signup
module.exports.validateSignup = (req, res, next) => {

    const { error, value } = signupSchema.validate(
        req.body,
        { abortEarly: false }
    );

    if (error) {

        const errMsg = error.details
            .map((el) => el.message)
            .join(", ");

        req.flash("error", errMsg);

        return res.redirect("/signup");
    }

    req.body = value;

    next();
};


// 8. Validate Login
module.exports.validateLogin = (req, res, next) => {

    const { error, value } = loginSchema.validate(
        req.body,
        { abortEarly: false }
    );

    if (error) {

        req.flash(
            "error",
            "Please enter a valid username and password!"
        );

        return res.redirect("/login");
    }

    req.body = value;

    next();
};