// controllers/onboardingController.js
const Customer = require("../models/Customer");
const nibss = require("../services/nibssService");

exports.onboard = async (req, res) => {
    const { email, bvn, nin } = req.body;

    if (!bvn && !nin) {
        return res.status(400).json({ message: "BVN or NIN required" });
    }

    try {
        if (bvn) await nibss.verifyBVN(bvn);
        if (nin) await nibss.verifyNIN(nin);

        const customer = await Customer.create({
            email,
            bvn,
            nin,
            isVerified: true
        });

        res.json(customer);
    } catch (err) {
        res.status(400).json({ message: "Verification failed" });
    }
};