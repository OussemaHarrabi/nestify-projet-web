# 🚀 Quick Start Guide

## Step 1: Install Dependencies

```bash
# In the project root
npm install
npm run setup
```

This will install dependencies for both frontend and backend.

## Step 2: Setup MongoDB

### Option A: Local MongoDB
```bash
# Make sure MongoDB is running locally
# Default connection: mongodb://localhost:27017/tunisia-real-estate
```

### Option B: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/tunisia-real-estate
   ```

## Step 3: Configure Environment

The `.env` files are already created with default values. You can modify them if needed:

**Backend** (`backend/.env`):
```env
PORT=4000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tunisia-real-estate
JWT_SECRET=tunisia_real_estate_secret_2024
```

**Frontend** (`frontend/.env.local`):
```env
VITE_API_BASE_URL=http://localhost:4000
```

## Step 4: Start Development

```bash
# Start both frontend and backend together
npm run dev
```

This will start:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:4000

## Step 5: Create a Promoter Account

1. Open http://localhost:5173
2. Click "S'inscrire" (Sign up)
3. Fill in the form:
   - Name: Your name
   - Email: your@email.com
   - Phone: +216 XX XXX XXX
   - Password: (min 6 characters)
   - **Type de compte**: Select "Promoter"
   - Company: Your company name
4. Click "Créer mon compte"

## Step 6: Add Properties

Once logged in as a promoter, you can add properties via the API:

```bash
# Example: Create a property
curl -X POST http://localhost:4000/api/properties \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Belle Villa à Tunis",
    "description": "Magnifique villa moderne avec jardin",
    "price": 450000,
    "location": "Tunis, La Marsa",
    "type": "Villa",
    "bedrooms": 4,
    "bathrooms": 3,
    "area": 250,
    "images": ["https://example.com/image1.jpg"],
    "amenities": ["Piscine", "Jardin", "Garage", "Climatisation"]
  }'
```

Or use Postman/Insomnia to interact with the API.

## 🎯 What's Next?

- Browse properties at http://localhost:5173/properties
- View property details
- Search and filter properties
- Manage your properties (if you're a promoter)

## 🐛 Troubleshooting

### Port already in use
```bash
# Windows
netstat -ano | findstr :4000
taskkill /PID <PID> /F

netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### MongoDB connection error
- Make sure MongoDB is running
- Check your connection string in `backend/.env`
- For Atlas, ensure your IP is whitelisted

### Frontend can't connect to backend
- Check that backend is running on port 4000
- Verify `VITE_API_BASE_URL` in `frontend/.env.local`

## 📚 Available Scripts

```bash
# Root level
npm run setup          # Install all dependencies
npm run dev            # Start both frontend and backend
npm run dev:frontend   # Start only frontend
npm run dev:backend    # Start only backend
npm run build:frontend # Build frontend for production

# Frontend (cd frontend)
npm run dev            # Development server
npm run build          # Production build
npm run preview        # Preview production build

# Backend (cd backend)
npm run dev            # Development with nodemon
npm start              # Production mode
```

## 🎨 Design Features

- **Airbnb Colors**: Red/pink (#FF5A5F) primary color
- **Tunisian Context**: Prices in DT, French interface
- **Responsive**: Works on all devices
- **Modern UI**: Clean, professional design

Enjoy building your Tunisian real estate platform! 🏠🇹🇳
