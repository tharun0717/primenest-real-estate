const mongoose = require("mongoose");
require("dotenv").config();

const Property = require("./models/Property");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    await Property.deleteMany();

    await Property.insertMany([
      {
        title: "Modern Apartment in Downtown",
        location: "Bangalore, Karnataka",
        price: "₹75,00,000",
        bedrooms: 3,
        bathrooms: 2,
        area: "1200 sqft",
        type: "Apartment",
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        description:
          "Luxury apartment located in the heart of Bangalore.",
      },

      {
        title: "Luxury Villa with Pool",
        location: "Mumbai, Maharashtra",
        price: "₹2,40,00,000",
        bedrooms: 5,
        bathrooms: 4,
        area: "3500 sqft",
        type: "Villa",
        image:
          "https://images.unsplash.com/photo-1613977257363-707ba9348227",
        description:
          "Premium villa with private swimming pool and garden.",
      },

      {
        title: "Premium Penthouse",
        location: "Hyderabad, Telangana",
        price: "₹1,80,00,000",
        bedrooms: 4,
        bathrooms: 3,
        area: "2400 sqft",
        type: "Penthouse",
        image:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
        description:
          "Elegant penthouse with skyline city views.",
      },

      {
        title: "Contemporary House",
        location: "Delhi, India",
        price: "₹95,00,000",
        bedrooms: 4,
        bathrooms: 3,
        area: "2200 sqft",
        type: "House",
        image:
          "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
        description:
          "Spacious contemporary house with modern architecture.",
      },

      {
        title: "Elite Beach Villa",
        location: "Goa, India",
        price: "₹3,20,00,000",
        bedrooms: 6,
        bathrooms: 5,
        area: "5000 sqft",
        type: "Villa",
        image:
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
        description:
          "Exclusive beachside luxury villa with ocean view.",
      },

      {
        title: "Skyline Luxury Apartment",
        location: "Chennai, Tamil Nadu",
        price: "₹1,10,00,000",
        bedrooms: 3,
        bathrooms: 3,
        area: "1800 sqft",
        type: "Apartment",
        image:
          "https://images.unsplash.com/photo-1494526585095-c41746248156",
        description:
          "Modern apartment with premium interiors and skyline view.",
      },
    ]);

    console.log("Properties Seeded Successfully");

    process.exit();
  })
  .catch((error) => {
    console.log(error);
  });