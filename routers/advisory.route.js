const express = require("express")
const router  = express.Router()
const { getPests, identifyPest, getCrops, getCropByCategory, getAIAdvice } = require("../controllers/advisory.controller")
const { protect } = require("../middleware/auth.middleware")

// Get all pests and diseases (supports ?category= and ?type=)
router.get("/pests", protect, getPests)

// Identify pest or disease based on symptoms
router.post("/identify", protect, identifyPest)

// Get all crop advisories (supports optional ?category= filter)
router.get("/crops", protect, getCrops)

// Get a single crop advisory by category slug
router.get("/crops/:category", protect, getCropByCategory)

// AI advice stub
router.post("/ai-advice", protect, getAIAdvice)

module.exports = router
