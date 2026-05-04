// routes/index.js
const express = require("express");
const router = express.Router();

const onboarding = require("../controllers/onboardingController");

router.post("/onboard", onboarding.onboard);

module.exports = router;