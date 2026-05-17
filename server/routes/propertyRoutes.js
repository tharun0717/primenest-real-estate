const express = require("express");
const router = express.Router();

const Property = require("../models/Property");


// GET ALL PROPERTIES

router.get("/", async (req, res) => {
  try {
    const properties = await Property.find();

    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// GET SINGLE PROPERTY

router.get("/:id", async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD PROPERTY

router.post("/", async (req, res) => {
  try {

    const property = await Property.create(
      req.body
    );

    res.status(201).json(property);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});


// CREATE PROPERTY

router.post("/", async (req, res) => {
  try {
    const newProperty = new Property(req.body);

    const savedProperty = await newProperty.save();

    res.status(201).json(savedProperty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE PROPERTY

router.put("/:id", async (req, res) => {
  try {

    const updatedProperty =
      await Property.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json(updatedProperty);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});


// DELETE PROPERTY

router.delete("/:id", async (req, res) => {
  try {
    await Property.findByIdAndDelete(req.params.id);

    res.json({ message: "Property deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// UPDATE PROPERTY

router.put("/:id", async (req, res) => {
  try {
    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedProperty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;