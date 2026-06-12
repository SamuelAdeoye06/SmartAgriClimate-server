const mongoose = require("mongoose")

const cropAdvisorySchema = new mongoose.Schema(
    {
        category: {
            type: String,
            required: true,
            unique: true,
            enum: ["grains", "tubers", "legumes", "vegetables", "plantains", "fruits", "cash_crops", "herbs"]
        },
        name: {
            type: String,
            required: true
        },
        icon: {
            type: String,
            default: ""
        },
        examples: {
            type: String,
            default: ""
        },
        soilPrep: {
            type: String,
            default: ""
        },
        plantingSeason: {
            type: String,
            default: ""
        },
        spacing: {
            type: String,
            default: ""
        },
        watering: {
            type: String,
            default: ""
        },
        fertilizer: {
            type: String,
            default: ""
        },
        harvestSigns: {
            type: String,
            default: ""
        },
        storage: {
            type: String,
            default: ""
        },
        commonPests: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
)

module.exports = mongoose.model("CropAdvisory", cropAdvisorySchema)
