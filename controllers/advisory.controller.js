const PestDisease  = require("../models/pestDisease.model")
const CropAdvisory = require("../models/cropAdvisory.model")

// ─────────────────────────────────────────────
// GET /api/advisory/pests
// Query params: ?category= & ?type=
// ─────────────────────────────────────────────
const getPests = async (req, res) => {
    try {
        const { category, type } = req.query
        const filter = {}

        if (category) filter.affectedCategories = category
        if (type)     filter.type = type

        const pests = await PestDisease.find(filter)
        res.status(200).json({
            message: "Pests and diseases retrieved successfully",
            count: pests.length,
            pests
        })
    } catch (error) {
        console.error("Get pests error:", error.message)
        res.status(500).json({ message: "Server error fetching pests and diseases" })
    }
}

// ─────────────────────────────────────────────
// POST /api/advisory/identify
// Body: { cropCategory, symptoms: [...] }
// ─────────────────────────────────────────────
const identifyPest = async (req, res) => {
    try {
        const { cropCategory, symptoms } = req.body

        if (!cropCategory) {
            return res.status(400).json({ message: "cropCategory is required" })
        }
        if (!Array.isArray(symptoms) || symptoms.length === 0) {
            return res.status(400).json({ message: "symptoms must be a non-empty array" })
        }

        const pests = await PestDisease.find({
            affectedCategories: cropCategory,
            symptoms: { $in: symptoms }
        })

        const results = pests.map(pest => {
            const pestObj = pest.toObject()
            const matchCount = pest.symptoms.filter(sym => symptoms.includes(sym)).length
            pestObj.matchCount = matchCount
            return pestObj
        })

        results.sort((a, b) => b.matchCount - a.matchCount)

        res.status(200).json({
            message: "Pest identification completed",
            count: results.length,
            results
        })
    } catch (error) {
        console.error("Identify pest error:", error.message)
        res.status(500).json({ message: "Server error during pest identification" })
    }
}

// ─────────────────────────────────────────────
// GET /api/advisory/crops
// Query params: ?category= (optional)
// ─────────────────────────────────────────────
const getCrops = async (req, res) => {
    try {
        const { category } = req.query
        const filter = category ? { category } : {}

        const advisories = await CropAdvisory.find(filter)
        res.status(200).json({
            message: "Crop advisories retrieved successfully",
            count: advisories.length,
            advisories
        })
    } catch (error) {
        console.error("Get crops error:", error.message)
        res.status(500).json({ message: "Server error fetching crop advisories" })
    }
}

// ─────────────────────────────────────────────
// GET /api/advisory/crops/:category
// ─────────────────────────────────────────────
const getCropByCategory = async (req, res) => {
    try {
        const { category } = req.params
        const advisory = await CropAdvisory.findOne({ category })

        if (!advisory) {
            return res.status(404).json({ message: `No advisory found for category: ${category}` })
        }

        res.status(200).json({
            message: "Crop advisory retrieved successfully",
            advisory
        })
    } catch (error) {
        console.error("Get crop by category error:", error.message)
        res.status(500).json({ message: "Server error fetching crop advisory" })
    }
}

// ─────────────────────────────────────────────
// POST /api/advisory/ai-advice
// Stub: AI advisory not implemented (paid API)
// ─────────────────────────────────────────────
const getAIAdvice = async (req, res) => {
    res.status(200).json({
        advice: "AI-generated advice is not available at this time. Please consult your local agricultural extension officer for personalised guidance.",
        generatedAt: new Date()
    })
}

module.exports = {
    getPests,
    identifyPest,
    getCrops,
    getCropByCategory,
    getAIAdvice
}
