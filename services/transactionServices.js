// services/transactionService.js
const mongoose = require("mongoose");
const Account = require("../models/Account");
const Transaction = require("../models/Transaction");
const { v4: uuid } = require("uuid");

exports.transfer = async (senderId, data) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const sender = await Account.findOne({ customerId: senderId }).session(session);

        if (sender.balance < data.amount) {
            throw new Error("Insufficient balance");
        }

        let receiver;

        if (data.type === "intra") {
            receiver = await Account.findOne({ accountNumber: data.accountNumber }).session(session);
            if (!receiver) throw new Error("Receiver not found");

            sender.balance -= data.amount;
            receiver.balance += data.amount;

            await sender.save();
            await receiver.save();
        }

        const tx = await Transaction.create([{
            reference: uuid(),
            senderAccountId: sender._id,
            receiverAccount: data.accountNumber,
            amount: data.amount,
            type: data.type,
            status: "success"
        }], { session });

        await session.commitTransaction();
        session.endSession();

        return tx;
    } catch (err) {
        await session.abortTransaction();
        session.endSession();
        throw err;
    }
};