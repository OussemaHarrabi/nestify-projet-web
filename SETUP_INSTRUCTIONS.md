# 🚀 Complete Setup Instructions

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js v16 or higher (`node --version`)
- ✅ npm v7 or higher (`npm --version`)
- ✅ MongoDB installed locally OR MongoDB Atlas account

---

## 📦 Step 1: Install Dependencies

Open terminal in the project root (`tunisia-real-estate/`) and run:

```bash
# Install root dependencies (concurrently)
npm install

# Install frontend and backend dependencies
npm run setup
```

This will install all dependencies for both frontend and backend.

---

## 🗄️ Step 2: Setup MongoDB

### Option A: Local MongoDB (Recommended for Development)

1. **Install MongoDB** (if not already installed):
   - Windows: Download from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Mac: `brew install mongodb-community`
   - Linux: Follow [official guide](https://docs.mongodb.com/manual/administration/install-on-linux/)

2. **Start MongoDB**:
   ```bash
   # Windows (run as service or)
   mongod
   
   # Mac
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

3. The default connection string is already set in `backend/.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/tunisia-real-estate
   ```

### Option B: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account and cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Update `backend/.env`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/tunisia-real-estate?retryWrites=true&w=majority
   ```
6. Replace `username` and `password` with your credentials
7. Whitelist your IP address in Atlas

---

## 🔐 Step 3: Environment Variables

Environment files are already created with default values. Review them:

### Backend (`backend/.env`)
```env
PORT=4000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tunisia-real-estate
JWT_SECRET=tunisia_real_estate_secret_2024
```

### Frontend (`frontend/.env.local`)
```env
VITE_API_BASE_URL=http://localhost:4000
```

**Note**: For production, change `JWT_SECRET` to a strong random string.

---

## 🌱 Step 4: Seed Sample Data (Optional but Recommended)

To populate the database with sample properties and users:

```bash
cd backend
npm run seed
```

This creates:
- **Promoter Account**: 
  - Email: `promoter@example.com`
  - Password: `password123`
- **User Account**: 
  - Email: `user@example.com`
  - Password: `password123`
- **6 Sample Properties** in various Tunisian cities

---

## 🚀 Step 5: Start Development Servers

### Option A: Start Both Together (Recommended)

From the project root:
```bash
npm run dev
```

This starts both servers simultaneously:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:4000

### Option B: Start Individually

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

---

## ✅ Step 6: Verify Installation

1. **Backend Check**: 
   - Open http://localhost:4000
   - You should see: `{"message": "Tunisia Real Estate API", ...}`

2. **Frontend Check**:
   - Open http://localhost:5173
   - You should see the homepage with hero section

3. **Test Login** (if you seeded data):
   - Click "Connexion"
   - Email: `promoter@example.com`
   - Password: `password123`
   - You should be logged in and see your name in the navbar

---

## 🎯 Step 7: Explore the Platform

### As a User:
1. Browse properties at http://localhost:5173/properties
2. Use filters (price, bedrooms, type, location)
3. Click on a property to view details
4. See promoter contact information

### As a Promoter:
1. Login with promoter account
2. Notice the "Promoteur" badge in the user menu
3. Use the API to create properties (see below)

---

## 📝 Creating Properties via API

### Using cURL:

```bash
# Get your token first by logging in
# Then use it in the Authorization header

curl -X POST http://localhost:4000/api/properties \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "Appartement S+2 à Tunis",
    "description": "Bel appartement moderne au centre ville",
    "price": 250000,
    "location": "Tunis Centre",
    "type": "Appartement",
    "bedrooms": 2,
    "bathrooms": 1,
    "area": 95,
    "images": ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"],
    "amenities": ["Ascenseur", "Parking", "Climatisation"]
  }'
```

### Using Postman/Insomnia:

1. **Login** to get token:
   - POST `http://localhost:4000/api/auth/login`
   - Body: `{"email": "promoter@example.com", "password": "password123"}`
   - Copy the `token` from response

2. **Create Property**:
   - POST `http://localhost:4000/api/properties`
   - Headers: `Authorization: Bearer YOUR_TOKEN`
   - Body: Property JSON (see example above)

---

## 🐛 Troubleshooting

### Port Already in Use

**Windows:**
```bash
# Find and kill process on port 4000
netstat -ano | findstr :4000
taskkill /PID <PID_NUMBER> /F

# Find and kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID_NUMBER> /F
```

**Mac/Linux:**
```bash
# Kill process on port 4000
lsof -ti:4000 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

### MongoDB Connection Error

- Ensure MongoDB is running: `mongod --version`
- Check connection string in `backend/.env`
- For Atlas: Verify IP whitelist and credentials

### Frontend Can't Connect to Backend

- Verify backend is running on port 4000
- Check `VITE_API_BASE_URL` in `frontend/.env.local`
- Check browser console for CORS errors

### CSS Not Loading (Tailwind warnings)

These warnings are normal and will disappear after running `npm install` in the frontend folder. Tailwind directives are processed during build.

---

## 📚 Available Commands

### Root Level
```bash
npm run setup          # Install all dependencies
npm run dev            # Start both servers
npm run dev:frontend   # Start only frontend
npm run dev:backend    # Start only backend
npm run build:frontend # Build frontend for production
```

### Frontend (cd frontend)
```bash
npm run dev      # Development server (port 5173)
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Backend (cd backend)
```bash
npm run dev    # Development with nodemon
npm start      # Production mode
npm run seed   # Seed sample data
```

---

## 🎨 Design Features

- **Airbnb Colors**: Primary #FF5A5F (red/pink)
- **Tunisian Context**: Prices in DT, French interface
- **Responsive**: Mobile-first design
- **Modern UI**: Rounded corners, soft shadows, smooth animations

---

## 📖 API Documentation

Full API documentation available at:
- `GET /` - API info and endpoints list
- See `README.md` for complete endpoint documentation

---

## 🎉 You're All Set!

Your Tunisia Real Estate platform is now running. Start by:
1. Creating a promoter account
2. Adding properties
3. Browsing and searching properties
4. Testing the user experience

For more details, see:
- `README.md` - Complete documentation
- `QUICK_START.md` - Quick reference
- `PROJECT_SUMMARY.md` - Project overview

**Happy coding! 🏠🇹🇳**
