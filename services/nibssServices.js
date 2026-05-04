// services/nibssService.js
const axios = require("axios");

const client = axios.create({
    baseURL: "https://nibssbyphoenix.onrender.com/api",
    headers: {
        Authorization: `Bearer ${process.env.NIBSS_TOKEN}`
    }
});

exports.verifyBVN = (bvn) => client.post("/verify-bvn", { bvn });
exports.verifyNIN = (nin) => client.post("/verify-nin", { nin });
exports.nameEnquiry = (accountNumber) => client.post("/name-enquiry", { accountNumber });
exports.transfer = (payload) => client.post("/transfer", payload);