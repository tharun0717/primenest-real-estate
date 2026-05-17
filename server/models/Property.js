const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: String,

    location: String,

    price: String,

    bedrooms: Number,

    bathrooms: Number,

    area: String,

    type: String,

    image: String,

    description: String,

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "Property",
  propertySchema
);