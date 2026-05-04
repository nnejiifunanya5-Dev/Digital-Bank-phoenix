// models/Customer.js
const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
    email: { type: String, unique: true },
    bvn: { type: String, unique: true, sparse: true },
    nin: { type: String, unique: true, sparse: true },
    isVerified: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Customer", customerSchema);