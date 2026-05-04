// services/accountService.js
const Account = require("../models/Account");

function generateAccountNumber() {
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

exports.createAccount = async (customerId) => {
    const existing = await Account.findOne({ customerId });
    if (existing) throw new Error("Account already exists");

    return Account.create({
        customerId,
        accountNumber: generateAccountNumber(),
        balance: 15000
    });
};