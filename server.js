// Import our tools
const express = require('express');
const path = require('path');

// Create our app
const app = express();
const PORT = 3000;

// Serve static files (CSS, images, HTML)
app.use(express.static('public'));
app.use(express.static('views'));

// ===== STATIC DATA - All your Goa destinations =====
const destinations = [
  {
    id: 1,
    name: "Fort Aguada",
    slug: "fort-aguada",
    region: "north",
    category: "heritage",
    description: "A well-preserved 17th-century Portuguese fort overlooking the Arabian Sea. Known for its lighthouse and sweeping views of the Goan coastline.",
    shortDescription: "17th-century Portuguese fort with lighthouse and sea views",
    keyHighlights: [
      "Sea-facing bastions and panoramic views",
      "Open daily, best at sunset",
      "17th-century Portuguese architecture",
      "Historic lighthouse"
    ],
    thingsToDo: [
      {
        title: "Guided Fort Walk",
        description: "Learn about the 17th-century history and Portuguese architecture"
      },
      {
        title: "Photography Spots",
        description: "Capture the lighthouse and sweeping sea vistas"
      },
      {
        title: "Sunset Viewing",
        description: "Experience breathtaking sunsets over the Arabian Sea"
      }
    ],
    tags: ["Fort", "Lighthouse", "Sunset", "History", "Portuguese"],
    location: {
      latitude: 15.4920,
      longitude: 73.7730
    },
    practicalInfo: {
      bestTime: "November to February, 4-6 PM",
      entryFee: "Free",
      openingHours: "9:00 AM - 6:00 PM"
    },
    images: [
      "/images/fort-aguada-1.jpg",
      "/images/fort-aguada-2.jpg",
      "/images/fort-aguada-3.jpg"
    ],
    videos: []
  },
  {
    id: 2,
    name: "Palolem Beach",
    slug: "palolem-beach",
    region: "south",
    category: "beach",
    description: "A serene crescent-shaped beach in South Goa known for its calm waters, palm-fringed shores, and dolphin spotting opportunities.",
    shortDescription: "Serene palm-fringed beach with calm waters and dolphin spotting",
    keyHighlights: [
      "Crescent-shaped natural bay",
      "Dolphin spotting tours",
      "Beach shacks and seafood",
      "Relaxed and peaceful atmosphere"
    ],
    thingsToDo: [
      {
        title: "Dolphin Watching",
        description: "Take a boat tour to spot dolphins in their natural habitat"
      },
      {
        title: "Beach Relaxation",
        description: "Enjoy the calm waters and white sandy beach"
      },
      {
        title: "Water Sports",
        description: "Try kayaking, paddle boarding, and swimming"
      }
    ],
    tags: ["Beach", "Sunset", "Seafood", "Relaxing", "Family", "Dolphins"],
    location: {
      latitude: 15.0106,
      longitude: 74.0235
    },
    practicalInfo: {
      bestTime: "October to March, Morning hours",
      entryFee: "Free",
      openingHours: "24 hours"
    },
    images: [
      "/images/palolem-beach-1.jpg",
      "/images/palolem-beach-2.jpg",
      "/images/palolem-beach-3.jpg"
    ],
    videos: []
  },
  {
    id: 3,
    name: "Baga Beach",
    slug: "baga-beach",
    region: "north",
    category: "beach",
    description: "One of Goa's most popular beaches known for its vibrant nightlife, water sports, and beach shacks serving delicious seafood.",
    shortDescription: "Popular beach known for nightlife and water sports",
    keyHighlights: [
      "Vibrant nightlife and beach parties",
      "Water sports and activities",
      "Beach shacks and seafood",
      "Shopping and local markets"
    ],
    thingsToDo: [
      {
        title: "Water Sports",
        description: "Try parasailing, jet skiing, and banana boat rides"
      },
      {
        title: "Nightlife Experience",
        description: "Enjoy beach parties and nightclubs"
      },
      {
        title: "Seafood Dining",
        description: "Experience fresh seafood at beachside shacks"
      }
    ],
    tags: ["Nightlife", "Water Sports", "Shacks", "Shopping", "Parties"],
    location: {
      latitude: 15.5585,
      longitude: 73.7497
    },
    practicalInfo: {
      bestTime: "November to February, Evening",
      entryFee: "Free",
      openingHours: "24 hours"
    },
    images: [
      "/images/baga-beach-1.jpg",
      "/images/baga-beach-2.jpg",
      "/images/baga-beach-3.jpg"
    ],
    videos: []
  },
  {
    id: 4,
    name: "Basilica of Bom Jesus",
    slug: "basilica-of-bom-jesus",
    region: "central",
    category: "heritage",
    description: "A UNESCO World Heritage site and historic church known for housing the relics of St. Francis Xavier.",
    shortDescription: "UNESCO World Heritage site with ancient relics",
    keyHighlights: [
      "UNESCO World Heritage Site",
      "Baroque architecture style",
      "Relics of St. Francis Xavier",
      "One of the oldest churches in Goa"
    ],
    thingsToDo: [
      {
        title: "Historical Tour",
        description: "Learn about the history and architecture"
      },
      {
        title: "Religious Visit",
        description: "Visit the tomb and relics of St. Francis Xavier"
      },
      {
        title: "Photography",
        description: "Capture the beautiful Baroque architecture"
      }
    ],
    tags: ["UNESCO", "Historic Church", "Religious", "Architecture", "Baroque"],
    location: {
      latitude: 15.5007,
      longitude: 73.9116
    },
    practicalInfo: {
      bestTime: "October to March, Morning hours",
      entryFee: "Free",
      openingHours: "9:00 AM - 6:30 PM"
    },
    images: [
      "/images/basilica-1.jpg",
      "/images/basilica-2.jpg",
      "/images/basilica-3.jpg"
    ],
    videos: []
  },
  {
    id: 5,
    name: "Dudhsagar Falls",
    slug: "dudhsagar-falls",
    region: "south",
    category: "nature",
    description: "Majestic four-tiered waterfall located on the Mandovi River. The name means 'Sea of Milk' in Hindi.",
    shortDescription: "Majestic four-tiered waterfall in the Mollem National Park",
    keyHighlights: [
      "Four-tiered waterfall",
      "Located in wildlife sanctuary",
      "Trekking and adventure",
      "Monsoon season spectacle"
    ],
    thingsToDo: [
      {
        title: "Trekking",
        description: "Trek through the jungle to reach the waterfall"
      },
      {
        title: "Swimming",
        description: "Swim in the natural pools at the base of the falls"
      },
      {
        title: "Photography",
        description: "Capture the stunning waterfall and surrounding nature"
      }
    ],
    tags: ["Waterfall", "Trekking", "Adventure", "Nature", "Wildlife"],
    location: {
      latitude: 15.3146,
      longitude: 74.3145
    },
    practicalInfo: {
      bestTime: "Monsoon season (June-September)",
      entryFee: "₹50 per person",
      openingHours: "9:00 AM - 5:30 PM"
    },
    images: [
      "/images/dudhsagar-1.jpg",
      "/images/dudhsagar-2.jpg",
      "/images/dudhsagar-3.jpg"
    ],
    videos: []
  },
  {
    id: 6,
    name: "Chapora Fort",
    slug: "chapora-fort",
    region: "north",
    category: "heritage",
    description: "Hilltop fort made famous by the Bollywood movie 'Dil Chahta Hai'. Offers panoramic views.",
    shortDescription: "Hilltop fort with panoramic views over sea and rivers",
    keyHighlights: [
      "Panoramic views of sea and rivers",
      "Famous from Bollywood movie",
      "Sunset viewing spot",
      "Historic Portuguese fort"
    ],
    thingsToDo: [
      {
        title: "Sunset Viewing",
        description: "Watch spectacular sunsets over the Arabian Sea"
      },
      {
        title: "Photography",
        description: "Capture panoramic views of the coastline"
      },
      {
        title: "Historical Exploration",
        description: "Explore the ruins of this 17th-century fort"
      }
    ],
    tags: ["Fort", "Sunset Point", "Views", "Dil Chahta Hai", "Ruins"],
    location: {
      latitude: 15.6042,
      longitude: 73.7364
    },
    practicalInfo: {
      bestTime: "October to March, Sunset time",
      entryFee: "Free",
      openingHours: "24 hours"
    },
    images: [
      "/images/chapora-1.jpg",
      "/images/chapora-2.jpg",
      "/images/chapora-3.jpg"
    ],
    videos: []
  },
  {
    id: 7,
    name: "Anjuna Beach",
    slug: "anjuna-beach",
    region: "north",
    category: "beach",
    description: "Famous for its Wednesday flea market, cliff views, and vibrant atmosphere.",
    shortDescription: "Famous for flea market and cliff views",
    keyHighlights: [
      "Wednesday flea market",
      "Cliff views and sunset points",
      "Vibrant nightlife",
      "Beach shacks and cafes"
    ],
    thingsToDo: [
      {
        title: "Flea Market",
        description: "Explore the famous Wednesday flea market"
      },
      {
        title: "Cliff Exploration",
        description: "Walk along the cliffs for stunning views"
      },
      {
        title: "Beach Parties",
        description: "Experience the vibrant nightlife"
      }
    ],
    tags: ["Flea Market", "Cliff Views", "Nightlife", "Shopping"],
    location: {
      latitude: 15.5678,
      longitude: 73.7412
    },
    practicalInfo: {
      bestTime: "November to February",
      entryFee: "Free",
      openingHours: "24 hours"
    },
    images: [
      "/images/anjuna-1.jpg",
      "/images/anjuna-2.jpg",
      "/images/anjuna-3.jpg"
    ],
    videos: []
  },
  {
    id: 8,
    name: "Colva Beach",
    slug: "colva-beach",
    region: "south",
    category: "beach",
    description: "Beautiful beach in South Goa with white sand and family-friendly atmosphere.",
    shortDescription: "Beautiful beach in South Goa with white sand",
    keyHighlights: [
      "White sandy beach",
      "Family-friendly atmosphere",
      "Water sports available",
      "Local seafood restaurants"
    ],
    thingsToDo: [
      {
        title: "Beach Relaxation",
        description: "Enjoy the wide sandy beach"
      },
      {
        title: "Water Sports",
        description: "Try various water activities"
      },
      {
        title: "Local Cuisine",
        description: "Taste authentic Goan seafood"
      }
    ],
    tags: ["Family Friendly", "Seafood", "Sunsets", "White Sand"],
    location: {
      latitude: 15.2794,
      longitude: 73.9142
    },
    practicalInfo: {
      bestTime: "October to April",
      entryFee: "Free",
      openingHours: "24 hours"
    },
    images: [
      "/images/colva-1.jpg",
      "/images/colva-2.jpg",
      "/images/colva-3.jpg"
    ],
    videos: []
  }
];

// ===== ROUTES =====

// Home Page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

// Destinations Page
app.get('/destinations', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'destinations.html'));
});

// Single Destination Page
app.get('/destinations/:slug', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'single-destination.html'));
});

// Explore Map Page
app.get('/explore-map', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'explore-map.html'));
});

// ===== API ROUTES =====

// Get all destinations
app.get('/api/destinations', (req, res) => {
  res.json(destinations);
});

// Get single destination by slug
app.get('/api/destinations/:slug', (req, res) => {
  const destination = destinations.find(d => d.slug === req.params.slug);
  if (destination) {
    res.json(destination);
  } else {
    res.status(404).json({ error: 'Destination not found' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Goa Tourism website running at: http://localhost:${PORT}`);
  console.log(`🏖️ ${destinations.length} destinations loaded`);
  console.log(`📍 Home: http://localhost:${PORT}`);
  console.log(`🗺️ Destinations: http://localhost:${PORT}/destinations`);
  console.log(`🗺️ Explore Map: http://localhost:${PORT}/explore-map`);
});