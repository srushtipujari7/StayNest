# 🏡 StayNest – Discover Your Next Stay

**Explore Places. Discover Properties. Share Experiences.**

StayNest is a full-stack accommodation listing platform that allows users to explore beautiful places, discover properties, create and manage their own listings, and share their experiences through reviews and ratings.

Built using Node.js, Express.js, MongoDB, and EJS, StayNest brings property discovery, smart search and filters, interactive maps, cloud image management, and secure user authentication together in one simple, responsive, and user-friendly web application.

## 🌐 Live Demo

Coming soon!

## ✨ Key Features

- **Property Discovery:** Explore listings across 16 accommodation categories.
- **Smart Search:** Search by property title, location, or country.
- **Filters and Sorting:** Filter by category and price range, and sort results.
- **Property Management:** Create, view, edit, and delete your own listings.
- **Interactive Maps:** View approximate property locations.
- **Reviews and Ratings:** Share feedback through comments and star ratings.
- **Cloud Image Storage:** Upload and manage images using Cloudinary.
- **User Authentication:** Register, log in, and log out.
- **Responsive Design:** Explore the website on desktop, tablet, and mobile.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript, Bootstrap, EJS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | Passport.js, Express Session, connect-mongo |
| Image Management | Cloudinary, Multer |
| Maps | Leaflet.js, OpenStreetMap |
| Geocoding | Nominatim |
| Validation | Joi |
| Security | Helmet, CSRF Protection, Express Rate Limit |
| Version Control | Git, GitHub |

## 📸 A Look Inside StayNest

### Home – Discover Your Next Stay
Explore accommodation listings through a clean and responsive interface.

![Homepage](screenshots/homepage1.png)

### Explore Properties
Browse different types of accommodation.

![Properties](screenshots/property.png)

### Find Your Perfect Stay
Search, filter, and sort properties based on your preferences.

![Search and Filters](screenshots/search-filter.png)

### Property Overview
View property images, descriptions, prices, and details.

![Property Details](screenshots/property-details.png)

### Explore the Location
View approximate property locations on interactive maps.

![Location Map](screenshots/map.png)

### Share Your Experience
Read and write reviews with star ratings.

![Reviews and Ratings](screenshots/review.png)

### List Your Own Property
Create a listing with images, pricing, and location information.

![Add Listing](screenshots/new-listing.png)

### Welcome Back
Log in to access your account.

![Login](screenshots/login.png)

### Join StayNest
Create an account and start exploring.

![Signup](screenshots/signup.png)

## 🏕️ Explore Different Categories

| Category | Category | Category | Category |
|---|---|---|---|
| Rooms | Beach | Mountains | Villas |
| Cabins | Treehouses | Castles | Amazing Pools |
| Camping | Farms | Arctic | Desert |
| Lakefront | City Stays | Islands | Other |

## ⚙️ How It Works

StayNest follows the MVC (Model-View-Controller) architecture to keep the application organized and easy to maintain.

```text
User Browser
     │
     ▼
Express Server
     │
     ▼
Routes & Middleware
     │
     ▼
Controllers
     ├── Models → MongoDB
     ├── EJS Views → User Browser
     ├── Cloudinary
     └── Nominatim Geocoding
```

- **Models:** Define database structure and relationships.
- **Views:** Display dynamic web pages using EJS.
- **Controllers:** Handle application logic and user requests.
- **Middleware:** Handle authentication, authorization, validation, and security.

## 📁 Project Structure

```text
StayNest/
├── config/
├── controllers/
├── init/
├── middleware/
├── models/
├── public/
│   ├── css/
│   └── js/
├── routes/
├── screenshots/
├── utils/
├── views/
│   ├── includes/
│   ├── layouts/
│   ├── listings/
│   └── users/
├── .env.example
├── .gitignore
├── app.js
├── cloudConfig.js
├── middleware.js
├── package.json
├── package-lock.json
├── schema.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 22.x and npm 10.x
- MongoDB
- Git
- Cloudinary account

### 1. Clone the Project

Clone this repository using its GitHub URL and open the project folder.

### 2. Install Dependencies

```bash
npm ci
```

### 3. Configure Environment Variables

Create a `.env` file using `.env.example` as a reference.

```env
PORT=5000
NODE_ENV=development
MONGO_URL=mongodb://127.0.0.1:27017/wanderlust
SESSION_SECRET=your_random_session_secret
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
GEOCODING_URL=https://nominatim.openstreetmap.org/search
GEOCODING_EMAIL=your_email@example.com
```

Replace placeholders with your own credentials. Generate a strong session secret using:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Never commit or share your `.env` file.

### 4. Start the Application

Make sure MongoDB is running.

```bash
npm start
```

Open [http://localhost:5000](http://localhost:5000).

For development mode:

```bash
npm run dev
```

A fresh database starts without existing listings. Register an account and create your own listings. The `init/index.js` script is a one-time migration utility, not a general-purpose seed script. Do not run it to initialize a fresh database.

## 🔐 Security and Reliability

- Password hashing and salting
- Session-based authentication with MongoDB session storage
- Listing ownership and review authorization checks
- CSRF token validation
- Login and signup rate limiting
- Helmet security headers
- Server-side and client-side input validation
- Image type and size validation
- Production secure cookie configuration
- Custom error handling and environment-based credentials

## 📊 Project at a Glance

| Metric | Details |
|---|---:|
| Local Demo Properties | 53 |
| Accommodation Categories | 16 |
| Local Demo User Accounts | 2 |
| Property Reviews | 5 |
| Production Dependencies | 17 |
| JavaScript Syntax Checks | 26/26 passed |
| Reported Dependency Vulnerabilities | 0 at last local audit |

The demo dataset is for educational purposes. Images, prices, descriptions, and approximate locations may not represent actual available accommodations. StayNest is a listing platform, not a booking or payment service.

## 🧪 Testing and Quality

Local testing covered authentication, authorization, listing CRUD, image management, reviews, search, filters, maps, input validation, database integrity, responsive design, and security checks.

Production deployment and live environment testing are pending.

## 💡 What I Learned

- Full-stack development and MVC architecture
- RESTful routing and MongoDB relationships
- Authentication and authorization
- Cloud image management and third-party API integration
- Application security, debugging, and testing
- Git and version control

## 🔮 Future Scope

- Wishlist and favourite properties
- Property booking and availability management
- Advanced search and recommendations
- Improved property image accuracy

These are possible future enhancements, not current features.

## 🙌 Acknowledgements

Node.js, Express.js, MongoDB, Bootstrap, Cloudinary, Leaflet, Nominatim, OpenStreetMap contributors, and Unsplash.

## 🎯 About This Project

StayNest is an educational and portfolio project built to demonstrate practical full-stack web development skills.

**Built with curiosity, learning, and a passion for web development.**

⭐ If you find this project interesting, consider giving the repository a star.
