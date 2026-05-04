// models/Transaction.js
const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    reference: { type: String, unique: true },
    senderAccountId: { type: mongoose.Schema.Types.ObjectId, ref: "Account" },
    receiverAccount: String,
    amount: Number,
    type: String, // intra/inter
    status: String
}, { timestamps: true });

module.exports = mongoose.model("Transaction", transactionSchema);