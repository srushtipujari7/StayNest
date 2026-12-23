const ExpressError = require("./ExpressError.js");

// Geocoding Configuration
const GEOCODING_URL =
    process.env.GEOCODING_URL ||
    "https://nominatim.openstreetmap.org/search";

const CONTACT_EMAIL =
    process.env.GEOCODING_EMAIL;

// Temporary Geocoding Cache
const cache = new Map();

const CACHE_DURATION = 24 * 60 * 60 * 1000;

const MAX_CACHE_SIZE = 1000;

// Request Queue
let requestQueue = Promise.resolve();

let lastRequestTime = 0;

const delay = (ms) =>
    new Promise(resolve => setTimeout(resolve, ms));


// Fetch Location Coordinates
const fetchGeometry = async (location, country) => {

    const cacheKey =
        `${location}, ${country}`.trim().toLowerCase();

    const cached = cache.get(cacheKey);

    if (
        cached &&
        Date.now() - cached.timestamp < CACHE_DURATION
    ) {
        return cached.geometry;
    }

    // Maintain minimum interval between requests
    const waitTime = Math.max(
        0,
        1100 - (Date.now() - lastRequestTime)
    );

    await delay(waitTime);

    const url = new URL(GEOCODING_URL);

    url.searchParams.set(
        "q",
        `${location}, ${country}`
    );

    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("limit", "1");

    if (!CONTACT_EMAIL) {
        throw new ExpressError(
            503,
            "Geocoding contact email is not configured!"
        );
    }

    let results;

    try {

        lastRequestTime = Date.now();

        const response = await fetch(url, {

            headers: {
                "User-Agent":
                    `StayNest/1.0 (${CONTACT_EMAIL})`,

                "Accept": "application/json"
            },

            signal: AbortSignal.timeout(10000)

        });

        if (!response.ok) {
            throw new Error(
                `Geocoding API status: ${response.status}`
            );
        }

        results = await response.json();

    } catch (error) {

        console.error(
            "Geocoding Error:",
            error.message
        );

        throw new ExpressError(
            503,
            "Location service is temporarily unavailable. Please try again later."
        );

    }

    if (!Array.isArray(results) || !results.length) {

        throw new ExpressError(
            400,
            "Location not found! Please enter a valid location."
        );

    }

    const latitude = Number(results[0].lat);

    const longitude = Number(results[0].lon);

    if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        Math.abs(latitude) > 90 ||
        Math.abs(longitude) > 180
    ) {

        throw new ExpressError(
            400,
            "Invalid location coordinates!"
        );

    }

    const geometry = {

        type: "Point",

        coordinates: [
            longitude,
            latitude
        ]

    };

    // Limit cache memory usage
    if (cache.size >= MAX_CACHE_SIZE) {

        const firstKey =
            cache.keys().next().value;

        cache.delete(firstKey);

    }

    cache.set(cacheKey, {
        geometry,
        timestamp: Date.now()
    });

    return geometry;

};


// Export Queued Geocoding Function
module.exports.getGeometry = (location, country) => {

    const task = requestQueue.then(() =>
        fetchGeometry(location, country)
    );

    requestQueue = task.catch(() => {});

    return task;

};