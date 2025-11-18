import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from './models/User.js'
import Property from './models/Property.js'

dotenv.config()

const sampleProperties = [
  {
    title: "Villa Moderne à La Marsa",
    description: "Magnifique villa moderne avec vue sur mer, située dans le quartier résidentiel de La Marsa. Comprend un grand jardin, piscine privée et garage pour 3 voitures.",
    price: 850000,
    location: "La Marsa, Tunis",
    type: "Villa",
    bedrooms: 5,
    bathrooms: 4,
    area: 350,
    amenities: ["Piscine", "Jardin", "Garage", "Vue mer", "Climatisation", "Chauffage central"],
    status: "available",
    featured: true
  },
  {
    title: "Appartement S+3 à Sousse",
    description: "Bel appartement spacieux au 4ème étage avec ascenseur, proche de toutes commodités. Cuisine équipée, balcon avec vue dégagée.",
    price: 280000,
    location: "Sousse Centre",
    type: "Appartement",
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    amenities: ["Ascenseur", "Balcon", "Cuisine équipée", "Parking", "Climatisation"],
    status: "available",
    featured: true
  },
  {
    title: "Maison Traditionnelle à Hammamet",
    description: "Charmante maison traditionnelle tunisienne rénovée, proche de la plage. Idéale pour résidence secondaire ou investissement locatif.",
    price: 420000,
    location: "Hammamet",
    type: "Maison",
    bedrooms: 4,
    bathrooms: 3,
    area: 200,
    amenities: ["Jardin", "Terrasse", "Proche plage", "Parking", "Climatisation"],
    status: "available",
    featured: true
  },
  {
    title: "Studio Meublé à Sfax",
    description: "Studio moderne entièrement meublé et équipé, idéal pour étudiant ou jeune professionnel. Proche université et centre-ville.",
    price: 95000,
    location: "Sfax Ville",
    type: "Studio",
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    amenities: ["Meublé", "Cuisine équipée", "Climatisation", "Internet"],
    status: "available"
  },
  {
    title: "Villa de Luxe à Gammarth",
    description: "Villa de standing avec architecture contemporaine, piscine à débordement, jardin paysager. Vue panoramique exceptionnelle.",
    price: 1200000,
    location: "Gammarth, Tunis",
    type: "Villa",
    bedrooms: 6,
    bathrooms: 5,
    area: 450,
    amenities: ["Piscine", "Jardin", "Garage", "Vue mer", "Salle de sport", "Sauna", "Climatisation", "Domotique"],
    status: "available",
    featured: true
  },
  {
    title: "Appartement S+2 à Monastir",
    description: "Appartement neuf dans résidence sécurisée avec piscine commune. Finitions de qualité, proche de toutes commodités.",
    price: 195000,
    location: "Monastir",
    type: "Appartement",
    bedrooms: 2,
    bathrooms: 1,
    area: 85,
    amenities: ["Piscine commune", "Sécurité 24/7", "Ascenseur", "Parking", "Climatisation"],
    status: "available"
  }
]

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ MongoDB connected')

    // Clear existing data
    await User.deleteMany({})
    await Property.deleteMany({})
    console.log('🗑️  Cleared existing data')

    // Create sample promoter
    const promoter = await User.create({
      name: "Ahmed Ben Ali",
      email: "promoter@example.com",
      password: "password123",
      phone: "+216 98 765 432",
      role: "promoter",
      company: "Tunisia Properties Group"
    })
    console.log('✅ Created sample promoter')

    // Create sample user
    await User.create({
      name: "Fatma Trabelsi",
      email: "user@example.com",
      password: "password123",
      phone: "+216 22 123 456",
      role: "user"
    })
    console.log('✅ Created sample user')

    // Create properties
    const properties = sampleProperties.map(prop => ({
      ...prop,
      promoter: promoter._id
    }))

    await Property.insertMany(properties)
    console.log(`✅ Created ${properties.length} sample properties`)

    console.log('\n🎉 Database seeded successfully!')
    console.log('\n📝 Sample Accounts:')
    console.log('Promoter:')
    console.log('  Email: promoter@example.com')
    console.log('  Password: password123')
    console.log('\nUser:')
    console.log('  Email: user@example.com')
    console.log('  Password: password123')

    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

seedDatabase()
