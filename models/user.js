const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const passportLocalMongoose =
    require("passport-local-mongoose").default;

const userSchema = new Schema({

    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,

        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please enter a valid email address!"
        ]
    }

}, {
    timestamps: true
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);