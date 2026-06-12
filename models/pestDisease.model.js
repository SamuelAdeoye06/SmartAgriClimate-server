const mongoose = require("mongoose")

const PestDiseaseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    type: {
        type: String,
        enum: ["pest", "disease"],
        required: true
    },
    affectedCategories: {
        type: [String],
        enum: ["grains", "tubers", "legumes", "vegetables", "plantains", "fruits", "cash_crops", "herbs"],
        default: []
    },
    symptoms: {
        type: [String],
        default: []
    },
    description: {
        type: String,
        default: ""
    },
    organicControl: {
        type: String,
        default: ""
    },
    chemicalControl: {
        type: String,
        default: ""
    },
    prevention: {
        type: String,
        default: ""
    },
    severity: {
        type: String,
        enum: ["low", "moderate", "high"],
        default: "moderate"
    },
    affectedCrops: {
        type: [String],
        default: []
    },
    imageUrl: {
        type: String,
        default: ""
    }
}, {
    timestamps: true,
    strict: true
})

const PestDiseaseModel = mongoose.model("pestDisease", PestDiseaseSchema)
module.exports = PestDiseaseModel
