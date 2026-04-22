const express = require("express");
const router = express.Router();
const Pet = require("../models/Pet");

// всички животни
router.get("/", async (req, res) => {
    const pets = await Pet.find();
    res.json(pets);
});

// добавяне
router.post("/", async (req, res) => {
    const pet = new Pet(req.body);
    await pet.save();
    res.send("Pet added");
});

module.exports = router;