const cloudinary = require("cloudinary").v2;

// Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
    secure: true
});


// Upload Image to Cloudinary
const uploadImage = (fileBuffer) => {

    return new Promise((resolve, reject) => {

        const uploadStream =
            cloudinary.uploader.upload_stream({

                folder: "wanderlust_DEV",

                resource_type: "image",

                allowed_formats: [
                    "jpg",
                    "jpeg",
                    "png",
                    "webp"
                ],

                transformation: [
                    {
                        width: 1600,
                        height: 1600,
                        crop: "limit",
                        quality: "auto:good"
                    }
                ]

            }, (error, result) => {

                if (error) {
                    return reject(error);
                }

                resolve({
                    url: result.secure_url,
                    filename: result.public_id
                });

            });

        uploadStream.on("error", reject);

        uploadStream.end(fileBuffer);

    });

};


// Delete Image from Cloudinary
const deleteImage = async (filename) => {

    if (!filename) {
        return;
    }

    return await cloudinary.uploader.destroy(
        filename,
        {
            resource_type: "image",
            invalidate: true
        }
    );

};


// Export Functions
module.exports = {
    cloudinary,
    uploadImage,
    deleteImage
};