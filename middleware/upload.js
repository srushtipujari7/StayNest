const multer = require("multer");

const ExpressError =
    require("../utils/ExpressError.js");


// Allowed Image Types
const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
];


// Multer Configuration
const upload = multer({

    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1,
        fields: 10,
        fieldSize: 20 * 1024
    },

    fileFilter: (req, file, cb) => {

        if (!allowedTypes.includes(file.mimetype)) {

            return cb(
                new ExpressError(
                    400,
                    "Only JPG, PNG and WebP images are allowed!"
                )
            );

        }

        cb(null, true);

    }

});


// Validate Actual Image Signature
const validateImage = (req, res, next) => {

    if (!req.file) {
        return next();
    }

    const buffer = req.file.buffer;

    const isJPEG =
        buffer.length >= 3 &&
        buffer[0] === 0xff &&
        buffer[1] === 0xd8 &&
        buffer[2] === 0xff;

    const isPNG =
        buffer.length >= 8 &&
        buffer.subarray(0, 8).equals(
            Buffer.from([
                0x89, 0x50, 0x4e, 0x47,
                0x0d, 0x0a, 0x1a, 0x0a
            ])
        );

    const isWebP =
        buffer.length >= 12 &&
        buffer.toString("ascii", 0, 4) === "RIFF" &&
        buffer.toString("ascii", 8, 12) === "WEBP";

    const validImage =
        (req.file.mimetype === "image/jpeg" && isJPEG) ||
        (req.file.mimetype === "image/png" && isPNG) ||
        (req.file.mimetype === "image/webp" && isWebP);

    if (!validImage) {

        return next(
            new ExpressError(
                400,
                "Invalid image file!"
            )
        );

    }

    next();

};


module.exports = {
    upload,
    validateImage
};