
const Listing = require("../models/listing.js");
const ExpressError = require("../utils/ExpressError.js");
const { uploadImage, deleteImage } = require("../cloudConfig.js");
const categories = require("../config/categories.js");
const { buildListingFilters } = require("../utils/listingFilters.js");
const { getGeometry } = require("../utils/geocoding.js");

// Safely Delete Cloudinary Image
const safeDeleteImage = async (filename) => {
    if (typeof filename !== "string" || !filename.startsWith("wanderlust_DEV/")) {
        return;
    }

    try {
        const isUsed = await Listing.exists({ "image.filename": filename });
        if (isUsed) return;

        const result = await deleteImage(filename);

        if (result?.result !== "ok" && result?.result !== "not found") {
            console.warn("Image cleanup incomplete:", filename);
        }
    } catch (error) {
        console.error("Image cleanup failed:", error.message);
    }
};

// Index Route - Search, Filter and Sort
module.exports.index = async (req, res) => {
    const { filter, sortBy, filters } = buildListingFilters(req.query);
    const allListings = await Listing.find(filter).sort(sortBy);

    res.render("listings/index.ejs", {
        allListings,
        categories,
        filters,
        resultCount: allListings.length
    });
};

// Render New Listing Form
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs", { categories });
};

// Show Listing
module.exports.showListing = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: { path: "author" }
        })
        .populate("owner");

    if (!listing) {
        req.flash("error", "Listing you requested does not exist!");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs", { listing });
};

// Create Listing
module.exports.createListing = async (req, res) => {
    if (!req.file) {
        throw new ExpressError(400, "Please upload an image!");
    }

    const { title, description, price, location, country, category } =
        req.body.listing;

    // Get coordinates using Nominatim
    const geometry = await getGeometry(location, country);

    const newListing = new Listing({
        title,
        description,
        price,
        location,
        country,
        category,
        owner: req.user._id,
        geometry
    });

    await newListing.validate();
    let uploadedImage;

    try {
        uploadedImage = await uploadImage(req.file.buffer);
        newListing.image = uploadedImage;
        await newListing.save();
    } catch (error) {
        if (uploadedImage) {
            await safeDeleteImage(uploadedImage.filename);
        }
        throw error;
    }

    req.flash("success", "New Listing Created Successfully!");
    return res.redirect("/listings");
};

// Render Edit Listing Form
module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing does not exist!");
        return res.redirect("/listings");
    }

    let originalImageUrl = listing.image?.url || "";

    if (originalImageUrl.startsWith("https://res.cloudinary.com/")) {
        originalImageUrl = originalImageUrl.replace("/upload/", "/upload/w_250/");
    }

    res.render("listings/edit.ejs", {
        listing,
        originalImageUrl,
        categories
    });
};

// Update Listing
module.exports.updateListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
        throw new ExpressError(404, "Listing not found!");
    }

    const { title, description, price, location, country, category } =
        req.body.listing;

    const oldImageFilename = listing.image?.filename;

    // Update coordinates only when location changes
    if (listing.location !== location || listing.country !== country) {
        listing.geometry = await getGeometry(location, country);
    }

    listing.title = title;
    listing.description = description;
    listing.price = price;
    listing.location = location;
    listing.country = country;

    if (category !== undefined) {
        listing.category = category;
    }

    await listing.validate();
    let uploadedImage;

    try {
        // Upload only when a new image is selected
        if (req.file) {
            uploadedImage = await uploadImage(req.file.buffer);
            listing.image = uploadedImage;
        }

        await listing.save();
    } catch (error) {
        if (uploadedImage) {
            await safeDeleteImage(uploadedImage.filename);
        }
        throw error;
    }

    // Delete old image after successful database update
    if (
        uploadedImage &&
        oldImageFilename &&
        oldImageFilename !== uploadedImage.filename
    ) {
        await safeDeleteImage(oldImageFilename);
    }

    req.flash("success", "Listing Updated Successfully!");
    return res.redirect(`/listings/${id}`);
};

// Delete Listing
module.exports.destroyListing = async (req, res) => {
    const { id } = req.params;

    const deletedListing = await Listing.findOneAndDelete({
        _id: id,
        owner: req.user._id
    });

    if (!deletedListing) {
        throw new ExpressError(404, "Listing not found!");
    }

    await safeDeleteImage(deletedListing.image?.filename);

    req.flash("success", "Listing Deleted Successfully!");
    return res.redirect("/listings");
};
