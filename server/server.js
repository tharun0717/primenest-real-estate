const authRoutes = require("./routes/authRoutes");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const propertyRoutes = require("./routes/propertyRoutes");

const app = express();


// MIDDLEWARE

app.use(cors());
app.use(express.json());


// TEST ROUTE

app.get("/", (req, res) => {
  res.send("API Running...");
});


// PROPERTY ROUTES

app.use("/api/properties", propertyRoutes);

app.use("/api/auth", authRoutes);


// CONNECT DATABASE

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((error) => {
    console.log("MongoDB Error:");
    console.log(error);
  });