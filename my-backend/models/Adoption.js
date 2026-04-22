const mongoose = require("mongoose");

const adoptionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    petId: { type: mongoose.Schema.Types.ObjectId, ref: "Pet" },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Adoption", adoptionSchema);