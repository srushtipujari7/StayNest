const property = (title, description, price, location, country, category, lng, lat, photo) => ({
    title,
    description,
    price,
    location,
    country,
    category,
    image: {
        filename: null,
        url: photo.startsWith("https://")
            ? photo
            : `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=900&q=80`
    },
    geometry: { type: "Point", coordinates: [lng, lat] }
});

const sampleListings = [
    // Rooms (Bedroom / Hotel Room interiors)
    property("Cozy Private Room", "A comfortable private room for a peaceful and affordable stay.", 800, "Mumbai", "India", "Rooms", 72.8777, 19.0760, "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80"),
    property("Modern Guest Room", "A bright and welcoming room with modern interiors.", 1000, "Pune", "India", "Rooms", 73.8567, 18.5204, "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80"),
    property("Comfortable City Room", "Enjoy a relaxing stay in a cozy room near the city center.", 1200, "Bangkok", "Thailand", "Rooms", 100.5018, 13.7563, "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80"),

    // Beach (Cottage, Tropical Coast, Ocean House)
    property("Goan Beachside Cottage", "Relax near the beach and enjoy a peaceful coastal getaway.", 1800, "Calangute", "India", "Beach", 73.7553, 15.5449, "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=900&q=80"),
    property("Tropical Beach Retreat", "Enjoy tropical surroundings and beautiful coastal scenery.", 2200, "Bali", "Indonesia", "Beach", 115.1889, -8.4095, "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"),
    property("Ocean View Beach House", "A relaxing beachside escape surrounded by natural beauty.", 2800, "Malibu", "United States", "Beach", -118.7798, 34.0259, "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80"),

    // Mountains (Himalayas, Munnar Hills, Swiss Alps)
    property("Himalayan Mountain Retreat", "Enjoy fresh mountain air and peaceful Himalayan views.", 1500, "Manali", "India", "Mountains", 77.1892, 32.2432, "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"),
    property("Peaceful Hilltop Stay", "A relaxing mountain getaway surrounded by scenic hills.", 1800, "Munnar", "India", "Mountains", 77.0595, 10.0889, "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80"),
    property("Alpine Mountain Escape", "Experience beautiful mountain scenery and a peaceful atmosphere.", 3500, "Interlaken", "Switzerland", "Mountains", 7.8632, 46.6863, "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80"),

    // Villas (Luxury modern house, Countryside villa, Mediterranean villa)
    property("Luxury Villa in Kolhapur", "A spacious villa ideal for families and weekend getaways.", 2200, "Kolhapur", "India", "Villas", 74.2433, 16.7050, "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80"),
    property("Elegant Countryside Villa", "Enjoy comfortable interiors and peaceful surroundings.", 3000, "Lonavala", "India", "Villas", 73.4072, 18.7546, "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80"),
    property("Mediterranean Style Villa", "A beautiful villa offering a relaxing holiday experience.", 4000, "Florence", "Italy", "Villas", 11.2558, 43.7696, "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"),

    // Cabins (Wooden cabins in forest/mountains)
    property("Cozy Wooden Cabin", "A peaceful wooden cabin surrounded by nature.", 1200, "Mahabaleshwar", "India", "Cabins", 73.6586, 17.9307, "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=80"),
    property("Forest Cabin Retreat", "Escape the busy city and relax in a quiet forest setting.", 1800, "Ooty", "India", "Cabins", 76.6950, 11.4102, "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80"),
    property("Rustic Mountain Cabin", "A charming cabin perfect for a relaxing nature getaway.", 2500, "Banff", "Canada", "Cabins", -115.5708, 51.1784, "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80"),

    // Treehouses (Green forest & tropical treehouses)
    property("Forest Treehouse Escape", "Experience a unique stay surrounded by greenery.", 1800, "Wayanad", "India", "Treehouses", 76.1320, 11.6854, "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80"),
    property("Eco-Friendly Treehouse", "Enjoy a peaceful nature-inspired treehouse experience.", 2200, "Coorg", "India", "Treehouses", 75.8069, 12.3375, "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=80"),
    property("Tropical Treehouse Retreat", "Relax among tropical trees and enjoy the natural surroundings.", 2800, "Monteverde", "Costa Rica", "Treehouses", -84.8250, 10.3000, "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80"),

    // Castles (Jaipur Palace, Edinburgh Castle, European Castle)
    property("Royal Heritage Stay", "Experience traditional architecture and a royal atmosphere.", 2500, "Jaipur", "India", "Castles", 75.7873, 26.9124, "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80"),
    property("Historic Castle Retreat", "Enjoy a heritage-inspired stay surrounded by historic architecture.", 4500, "Edinburgh", "United Kingdom", "Castles", -3.1883, 55.9533, "https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?auto=format&fit=crop&w=900&q=80"),
    property("European Castle Escape", "Discover historic charm and beautiful countryside surroundings.", 5000, "Sintra", "Portugal", "Castles", -9.3817, 38.8029, "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=900&q=80"),

    // Amazing Pools (Villa pools, resort pool, infinity pool)
    property("Private Pool Villa", "Enjoy a refreshing poolside holiday with comfortable surroundings.", 3000, "Goa", "India", "Amazing Pools", 74.1240, 15.2993, "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=900&q=80"),
    property("Luxury Poolside Resort", "Relax beside a beautiful swimming pool in a tropical setting.", 3500, "Bali", "Indonesia", "Amazing Pools", 115.1889, -8.4095, "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80"),
    property("Tropical Infinity Pool Stay", "Enjoy a peaceful holiday with a beautiful poolside atmosphere.", 4200, "Phuket", "Thailand", "Amazing Pools", 98.3381, 7.9519, "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=900&q=80"),

    // Camping (Lakeside tent, forest tent, mountain camp)
    property("Lakeside Camping Retreat", "Enjoy outdoor camping under the stars near a peaceful lake.", 600, "Pawna Lake", "India", "Camping", 73.4780, 18.6720, "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80"),
    property("Forest Camping Experience", "Reconnect with nature and enjoy an affordable outdoor adventure.", 900, "Rishikesh", "India", "Camping", 78.2676, 30.0869, "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=900&q=80"),
    property("Mountain Camping Adventure", "Spend a relaxing night surrounded by beautiful mountain scenery.", 1200, "Kasol", "India", "Camping", 77.3152, 32.0100, "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"),

    // Farms (Green farm, farmhouse, Tuscany countryside)
    property("Peaceful Organic Farmstay", "Experience countryside living surrounded by green farmland.", 1000, "Kolhapur", "India", "Farms", 74.2433, 16.7050, "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80"),
    property("Green Valley Farmhouse", "Enjoy fresh air and a peaceful rural holiday.", 1500, "Nashik", "India", "Farms", 73.7898, 19.9975, "https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=900&q=80"),
    property("Countryside Farm Retreat", "Relax in a beautiful rural landscape away from city life.", 2200, "Tuscany", "Italy", "Farms", 11.2558, 43.7696, "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=80"),

    // Arctic (Aurora northern lights, snowy winter cabin, arctic landscape)
    property("Northern Lights Cabin", "Experience snowy landscapes and a cozy winter getaway.", 4500, "Tromso", "Norway", "Arctic", 18.9553, 69.6492, "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=900&q=80"),
    property("Arctic Winter Retreat", "Enjoy a peaceful stay surrounded by beautiful winter scenery.", 5000, "Rovaniemi", "Finland", "Arctic", 25.7294, 66.5039, "https://images.unsplash.com/photo-1418985991508-e47386d96a71?auto=format&fit=crop&w=900&q=80"),
    property("Snowy Arctic Escape", "Discover breathtaking snowy landscapes in a relaxing Arctic setting.", 6000, "Longyearbyen", "Norway", "Arctic", 15.6469, 78.2232, "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=900&q=80"),

    // Desert (Jaisalmer dunes, Dubai desert, Sahara Morocco)
    property("Desert Camping Retreat", "Enjoy golden sand dunes and a memorable desert experience.", 1200, "Jaisalmer", "India", "Desert", 70.9120, 26.9157, "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80"),
    property("Luxury Desert Oasis", "Relax in a beautiful desert setting away from the busy city.", 3500, "Dubai", "United Arab Emirates", "Desert", 55.2708, 25.2048, "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=900&q=80"),
    property("Golden Desert Escape", "Experience peaceful desert landscapes and beautiful sunsets.", 2500, "Merzouga", "Morocco", "Desert", -4.0134, 31.0802, "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80"),

    // Lakefront (Lakeside boat/water views)
    property("Peaceful Lakeside Stay", "Enjoy beautiful lake views and a relaxing weekend getaway.", 1500, "Udaipur", "India", "Lakefront", 73.7125, 24.5854, "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=80"),
    property("Lake View Cottage", "A cozy retreat near a beautiful lake surrounded by nature.", 1800, "Nainital", "India", "Lakefront", 79.4636, 29.3803, "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=900&q=80"),
    property("Scenic Lakefront Retreat", "Relax beside the lake and enjoy peaceful natural surroundings.", 3000, "Lake Tahoe", "United States", "Lakefront", -120.0324, 39.0968, "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=900&q=80"),

    // City Stays (Modern city apartments/studios)
    property("Modern City Apartment", "A stylish apartment ideal for exploring the city.", 1500, "Bengaluru", "India", "City Stays", 77.5946, 12.9716, "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"),
    property("Comfortable Urban Studio", "A modern studio offering a convenient and comfortable stay.", 1800, "Hyderabad", "India", "City Stays", 78.4867, 17.3850, "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80"),
    property("Downtown Apartment Retreat", "Enjoy modern interiors and easy access to city attractions.", 3200, "Tokyo", "Japan", "City Stays", 139.6917, 35.6895, "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80"),

    // Islands (Maldives/Havelock/Fiji water bungalows & islands)
    property("Tropical Island Retreat", "Enjoy peaceful island scenery and a relaxing holiday.", 2500, "Havelock Island", "India", "Islands", 92.9876, 12.0250, "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80"),
    property("Beautiful Island Escape", "Relax in a tropical paradise surrounded by clear blue waters.", 4500, "Male", "Maldives", "Islands", 73.5093, 4.1755, "https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=900&q=80"),
    property("Island Paradise Stay", "Discover beautiful tropical surroundings and peaceful beaches.", 4000, "Nadi", "Fiji", "Islands", 177.4167, -17.7765, "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80"),

    // Other (Heritage home, Nature resort, Boutique stay)
    property("Traditional Heritage Homestay", "Experience local culture and a comfortable traditional stay.", 1000, "Hampi", "India", "Other", 76.4600, 15.3350, "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"),
    property("Peaceful Nature Resort", "Enjoy a relaxing getaway surrounded by natural beauty.", 1800, "Dandeli", "India", "Other", 74.6190, 15.2477, "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80"),
    property("Boutique Holiday Retreat", "A welcoming holiday stay with stylish interiors and peaceful surroundings.", 2500, "Kandy", "Sri Lanka", "Other", 80.6337, 7.2906, "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80")
];

module.exports = { data: sampleListings };