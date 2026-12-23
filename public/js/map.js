
// StayNest - Leaflet Map Integration

(() => {

    const mapContainer =
        document.getElementById("map");

    const mapData =
        document.getElementById("map-data");

    if (!mapContainer || !mapData) {
        return;
    }

    // Check Leaflet Library
    if (typeof L === "undefined") {

        mapContainer.textContent =
            "Map service is temporarily unavailable.";

        return;

    }

    try {

        // Read Listing Data
        const listing =
            JSON.parse(mapData.dataset.listing);

        const coordinates =
            listing.geometry?.coordinates;

        // Validate Coordinates
        if (
            !Array.isArray(coordinates) ||
            coordinates.length !== 2 ||
            !coordinates.every(Number.isFinite) ||
            Math.abs(coordinates[0]) > 180 ||
            Math.abs(coordinates[1]) > 90
        ) {

            mapContainer.textContent =
                "Location is not available for this listing.";

            return;

        }

        // MongoDB: [longitude, latitude]
        const [longitude, latitude] = coordinates;

        // Leaflet: [latitude, longitude]
        const position = [latitude, longitude];

        // Initialize Map
        const map = L.map("map", {

            scrollWheelZoom: false

        }).setView(position, 12);


        // OpenStreetMap Tile Layer
        L.tileLayer(
            "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                maxZoom: 19,

                attribution:
                    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }
        ).addTo(map);


        // Custom StayNest Marker
        const customIcon = L.divIcon({

            className: "staynest-map-marker",

            html: `
                <div class="map-marker-pin">
                    <i class="fa-solid fa-house"></i>
                </div>
            `,

            iconSize: [44, 44],

            iconAnchor: [22, 44],

            popupAnchor: [0, -44]

        });


        // Create Safe Popup Content
        const popupContent =
            document.createElement("div");

        popupContent.className =
            "staynest-map-popup";


        const title =
            document.createElement("h6");

        title.textContent =
            listing.title || "StayNest Property";


        const location =
            document.createElement("p");

        location.textContent =
            `${listing.location}, ${listing.country}`;


        const message =
            document.createElement("small");

        message.textContent =
            "Approximate property location.";


        popupContent.append(
            title,
            location,
            message
        );


        // Add Property Marker
        L.marker(position, {

            icon: customIcon,

            title: listing.title || "Property Location"

        })
            .addTo(map)
            .bindPopup(popupContent);


        // Adjust Map Size
        map.whenReady(() => {

            map.invalidateSize();

        });


    } catch (error) {

        console.error(
            "Map initialization failed:",
            error.message
        );

        mapContainer.textContent =
            "Unable to display property location.";

    }

})();
