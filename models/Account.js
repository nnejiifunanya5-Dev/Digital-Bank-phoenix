// models/Account.js
const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema({
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", unique: true },
    accountNumber: { type: String, unique: true },
    balance: { type: Number, default: 15000 }
}, { timestamps: true });

module.exports = mongoose.model("Account", accountSchema);