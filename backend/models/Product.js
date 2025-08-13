const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  image: String,
  name: String,
  price: Number,
  rating: Number
}, { timestamps: true,  collection: "products" });

module.exports = mongoose.model("Product", productSchema);
