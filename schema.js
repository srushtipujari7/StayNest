const Joi = require("joi");

const categories = require("./config/categories.js");

// Listing Validation
module.exports.listingSchema = Joi.object({

    listing: Joi.object({

        title: Joi.string()
            .trim()
            .min(3)
            .max(100)
            .required(),

        description: Joi.string()
            .trim()
            .min(10)
            .max(2000)
            .required(),

        location: Joi.string()
            .trim()
            .max(100)
            .required(),

        country: Joi.string()
            .trim()
            .max(100)
            .required(),

        price: Joi.number()
            .min(0)
            .required(),

        category: Joi.string()
            .valid(...categories)
            .optional()

    }).required()

});

// Review Validation
module.exports.reviewSchema = Joi.object({

    review: Joi.object({

        rating: Joi.number()
            .integer()
            .min(1)
            .max(5)
            .required(),

        comment: Joi.string()
            .trim()
            .required()

    }).required()
});

// Signup Validation
module.exports.signupSchema = Joi.object({

    username: Joi.string()
        .trim()
        .min(3)
        .max(30)
        .pattern(/^[a-zA-Z0-9_]+$/)
        .required()
        .messages({
            "string.pattern.base":
                "Username can contain only letters, numbers and underscores!"
        }),

    email: Joi.string()
        .trim()
        .lowercase()
        .email({ tlds: { allow: false } })
        .max(254)
        .required(),

    password: Joi.string()
    .min(4)
    .max(128)
    .required()
    .messages({
        "string.min": "Password must contain at least 4 characters!"
    })

});

// Login Validation
module.exports.loginSchema = Joi.object({

    username: Joi.string()
        .trim()
        .max(254)
        .required(),

    password: Joi.string()
        .max(128)
        .required()

});