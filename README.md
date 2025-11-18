# Tunisia Real Estate Platform

A modern real estate platform for Tunisia with Airbnb-inspired design, built for property promoters to sell properties across Tunisia.

## 🎨 Features

- **Airbnb-Style Design**: Clean, modern UI with Airbnb's signature red/pink color scheme (#FF5A5F)
- **Tunisian Context**: All prices in Tunisian Dinars (DT), French language interface
- **Promoter-Focused**: Platform designed for real estate promoters to list and manage properties
- **Sales Only**: Focused exclusively on property sales (no rentals)
- **Simplified Backend**: Clean CRUD operations with MongoDB
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## 🚀 Tech Stack

### Frontend
- React 18
- React Router v7
- Tailwind CSS (Airbnb color palette)
- Axios
- React Toastify
- React Icons
- Vite

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

## 📋 Prerequisites

- Node.js v16+ 
- npm v7+
- MongoDB (local or Atlas)

## 🛠️ Installation

### 1. Clone or navigate to the project

```bash
cd tunisia-real-estate
```

### 2. Install dependencies

```bash
# Install root dependencies
npm install

# Install all project dependencies (frontend + backend)
npm run setup
```

### 3. Configure Environment Variables

#### Backend (.env)
```env
PORT=4000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tunisia-real-estate
JWT_SECRET=your_jwt_secret_key_here
```

#### Frontend (.env.local)
```env
VITE_API_BASE_URL=http://localhost:4000
```

### 4. Start Development Servers

```bash
# Start both frontend and backend
npm run dev

# Or start individually:
npm run dev:frontend  # Frontend on http://localhost:5173
npm run dev:backend   # Backend on http://localhost:4000
```

## 📁 Project Structure

```
tunisia-real-estate/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── PropertyCard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Properties.jsx
│   │   │   ├── PropertyDetails.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── NotFound.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── tailwind.config.js (Airbnb colors)
│   └── package.json
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Property.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── properties.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
└── package.json
```

## 🎨 Design System

### Color Palette (Airbnb)
- Primary: `#FF5A5F` (Airbnb Red/Pink)
- Hover: `#E04347`
- Light: `#FFE3E3`
- Dark: `#C13339`

### Typography
- Font Family: Circular, -apple-system, BlinkMacSystemFont, Roboto

### Components
- Border Radius: 12px (rounded-airbnb)
- Shadows: Airbnb-style soft shadows
- Buttons: Primary (red/pink) and Secondary (white with border)

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user/promoter
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user (protected)

### Properties
- `GET /api/properties` - Get all properties (with filters)
- `GET /api/properties/:id` - Get single property
- `POST /api/properties` - Create property (promoter only)
- `PUT /api/properties/:id` - Update property (promoter only)
- `DELETE /api/properties/:id` - Delete property (promoter only)
- `GET /api/properties/promoter/my-properties` - Get promoter's properties

### Query Parameters for GET /api/properties
- `search` - Text search in title, description, location
- `minPrice` - Minimum price in DT
- `maxPrice` - Maximum price in DT
- `bedrooms` - Minimum number of bedrooms
- `type` - Property type (Appartement, Maison, Villa, Studio, etc.)
- `location` - Filter by location
- `limit` - Results per page (default: 20)
- `page` - Page number (default: 1)

## 👤 User Roles

### User (Regular)
- Browse properties
- View property details
- Contact promoters

### Promoter
- All user permissions
- Create, edit, and delete own properties
- Manage property listings

### Admin
- All permissions
- Manage all properties
- Manage users

## 🌍 Tunisian Context

- **Currency**: All prices displayed in Tunisian Dinars (DT)
- **Language**: French interface (can be extended to Arabic)
- **Locations**: Major Tunisian cities (Tunis, Sousse, Sfax, Hammamet, Monastir, etc.)
- **Property Types**: Adapted to Tunisian real estate market

## 📱 Features Removed from Original

- ❌ Contact page
- ❌ About page / Founders section
- ❌ AI Property Hub
- ❌ Rental properties (sales only)
- ❌ Complex AI features
- ❌ Team members section

## 🔒 Security

- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes for promoter actions
- Role-based access control

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Backend (Render/Railway/Heroku)
```bash
cd backend
# Set environment variables
# Deploy with Node.js
```

## 📝 Environment Variables

Make sure to set these in production:
- Strong `JWT_SECRET`
- Production MongoDB URI
- CORS settings
- NODE_ENV=production

## 🤝 Contributing

This is a custom project for Tunisian real estate. Feel free to adapt it to your needs.

## 📄 License

MIT

## 🆘 Support

For issues or questions, check the console logs in both frontend and backend terminals.

---

**Built with ❤️ for the Tunisian Real Estate Market**
