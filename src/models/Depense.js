const mongoose = require("mongoose");

const DepenseSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["Carburant", "Huile", "Réparations"],
    required: true,
  },
  saisie: {
    type: String,
    enum: ["Manuelle", "Scanner reçu"],
    default: "Manuelle",
  },
  date: {
    type: Date,
    required: true,
  },
  quantite: {
    type: Number,
    required: true,
  },
  montant: {
    type: Number,
    required: true,
  },
});

module.exports = mongoose.model("Depense", DepenseSchema);
