
const categories = require("../config/categories.js");
const ExpressError = require("./ExpressError.js");

// Read safe query parameters
const getText = (value) =>
    typeof value === "string" ? value.trim() : "";

// Escape special regex characters
const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Validate price
const getPrice = (value) => {
    if (value === "") return undefined;
    const price = Number(value);
    if (!Number.isFinite(price) || price < 0) {
        throw new ExpressError(400, "Invalid price range!");
    }
    return price;
};

module.exports.buildListingFilters = (query) => {
    const search = getText(query.search).slice(0, 100);
    const category = getText(query.category);
    const minPrice = getText(query.minPrice);
    const maxPrice = getText(query.maxPrice);
    const sort = getText(query.sort);

    const filter = {};

    // Search by title, location or country
    if (search) {
        const regex = new RegExp(escapeRegex(search), "i");
        filter.$or = [
            { title: regex },
            { location: regex },
            { country: regex }
        ];
    }

    // Category filter
    if (category) {
        if (!categories.includes(category)) {
            throw new ExpressError(400, "Invalid category!");
        }
        filter.category = category;
    }

    // Price range filter
    const min = getPrice(minPrice);
    const max = getPrice(maxPrice);

    if (min !== undefined && max !== undefined && min > max) {
        throw new ExpressError(400, "Minimum price cannot exceed maximum price!");
    }

    if (min !== undefined || max !== undefined) {
        filter.price = {};
        if (min !== undefined) filter.price.$gte = min;
        if (max !== undefined) filter.price.$lte = max;
    }

    // Sorting options
    const sortOptions = {
        latest: { createdAt: -1, _id: -1 },
        price_asc: { price: 1, _id: 1 },
        price_desc: { price: -1, _id: 1 },
        title_asc: { title: 1, _id: 1 }
    };

    const selectedSort = Object.hasOwn(sortOptions, sort)
        ? sort : "latest";

    return {
        filter,
        sortBy: sortOptions[selectedSort],
        filters: {
            search,
            category,
            minPrice,
            maxPrice,
            sort: selectedSort
        }
    };
};
