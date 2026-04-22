const express = require("express");
const router = express.Router();
const Adoption = require("../models/Adoption");
const Pet = require("../models/Pet");

// осиновяване
router.post("/", async (req, res) => {
    const adoption = new Adoption(req.body);
    await adoption.save();

    await Pet.findByIdAndUpdate(req.body.petId, { adopted: true });

    res.send("Pet adopted 🐾");
});

// всички осиновявания
router.get("/", async (req, res) => {
    const data = await Adoption.find()
        .populate("userId")
        .populate("petId");

    res.json(data);
});

module.exports = router;