// scripts/seedAdvisory.js
require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") })
const mongoose = require("mongoose")
const PestDisease = require("../models/pestDisease.model")
const CropAdvisory = require("../models/cropAdvisory.model")

const pestDiseaseSeedData = [
    {
        name: "Fall Armyworm",
        type: "pest",
        affectedCategories: ["grains"],
        symptoms: ["holes_in_leaves", "chewed_leaves", "chewed_tassels", "frass_on_leaves"],
        description: "A highly destructive moth larva that feeds rapidly on maize, rice, and sorghum leaves, tassels, and ears.",
        organicControl: "Handpick larvae, spray neem seed oil extract, or apply garlic-pepper spray solution to leaf whorls.",
        chemicalControl: "Apply insecticides containing Emamectin Benzoate (e.g., Attack, Sharpshooter in the Nigerian market) or Cypermethrin-based blends (e.g., Best Action) at early leaf stage.",
        prevention: "Plant early in the season, apply intercropping using the push-pull method (with desmodium), and monitor crops weekly.",
        severity: "high",
        affectedCrops: ["maize", "rice", "sorghum"],
        imageUrl: ""
    },
    {
        name: "Cassava Mosaic Disease",
        type: "disease",
        affectedCategories: ["tubers"],
        symptoms: ["yellow_leaves", "leaf_curling", "mosaic_pattern", "stunted_growth", "distorted_leaves"],
        description: "A severe viral disease transmitted by whiteflies (Bemisia tabaci) that causes distortion, leaf discoloration, and dramatic reduction in cassava tuber yield.",
        organicControl: "Uproot and burn infected plants (roguing) immediately. Plant disease-resistant cassava cultivars developed by IITA (e.g., TMS 30572, TMS 4(2)1425).",
        chemicalControl: "No direct chemical treatment for viruses. Use insecticides like Imidacloprid (e.g., Lara, Dimeforce) to manage the whitefly vector populations.",
        prevention: "Obtain healthy, certified stem cuttings from reliable sources. Avoid transporting stem cuttings from infected fields.",
        severity: "high",
        affectedCrops: ["cassava"],
        imageUrl: ""
    },
    {
        name: "Tomato Blight",
        type: "disease",
        affectedCategories: ["vegetables"],
        symptoms: ["brown_spots", "black_spots", "wilting", "leaf_spots", "rotting_fruit"],
        description: "A destructive fungal infection (both Early and Late Blight) that thrives in warm, humid weather, causing severe dark spots on leaves, stems, and fruits, often leading to total crop failure.",
        organicControl: "Remove affected leaves, apply organic copper-based sprays, mulch the soil surface, and avoid overhead watering to prevent spore splash.",
        chemicalControl: "Apply fungicides containing Mancozeb (e.g., Forcezeb, Redforce) or systemic formulations like Metalaxyl-Mancozeb (e.g., Ridomil Gold) every 7-14 days.",
        prevention: "Ensure wide spacing between plants for ventilation, stake tomato plants off the ground, and rotate crops with grains or legumes.",
        severity: "high",
        affectedCrops: ["tomato", "pepper", "eggplant"],
        imageUrl: ""
    },
    {
        name: "Pod Borer",
        type: "pest",
        affectedCategories: ["legumes"],
        symptoms: ["holes_in_pods", "damaged_flowers", "chewed_seeds"],
        description: "A major legume pest (Maruca vitrata) in West Africa that feeds on flowers and shoots, and bores holes into cowpea and bean pods to eat developing seeds.",
        organicControl: "Spray neem leaf extract or neem seed oil regularly. Use intercropping configurations (cowpea-maize or cowpea-sorghum).",
        chemicalControl: "Spray synthetic pyreptroids combined with neonicotinoids (e.g., Dragon, Double Force, or Kestrel in Nigerian markets) during flowering and pod formation.",
        prevention: "Plant early-maturing and pest-resistant cowpea varieties. Remove crop debris after harvesting.",
        severity: "high",
        affectedCrops: ["cowpea", "beans", "soybeans"],
        imageUrl: ""
    },
    {
        name: "Black Sigatoka",
        type: "disease",
        affectedCategories: ["plantains"],
        symptoms: ["black_spots", "yellow_leaves", "premature_leaf_death", "leaf_streaks"],
        description: "A devastating leaf spot disease caused by the fungus Mycosphaerella fijiensis. It darkens plantain leaves, significantly reducing crop yield and bunch size.",
        organicControl: "Prune off and burn heavily spotted leaves to decrease spore load. Keep spacing wide and ensure adequate field drainage.",
        chemicalControl: "Apply systemic fungicides such as Propiconazole or Triadimenol, or contact fungicides like Mancozeb (Forcezeb).",
        prevention: "Plant resistant banana/plantain hybrids, control weeds to lower humidity in the field, and apply potassium-rich fertilizers.",
        severity: "high",
        affectedCrops: ["plantain", "banana"],
        imageUrl: ""
    },
    {
        name: "Aphids",
        type: "pest",
        affectedCategories: ["vegetables", "herbs"],
        symptoms: ["leaf_curling", "sticky_residue", "yellow_leaves", "stunted_growth"],
        description: "Small, soft-bodied insects that suck sap from plant stems and leaves. They secrete honeydew which attracts mold and transmits viral diseases.",
        organicControl: "Spray affected crops with insecticidal soap, neem oil, or wood ash water extract. Encourage ladybird beetles and other natural predators.",
        chemicalControl: "Spray systemic insecticides like Imidacloprid (e.g., Lara, Dimeforce) or contact sprays containing Cypermethrin (e.g., Best Action).",
        prevention: "Control weeds surrounding the crop field and avoid excessive nitrogen fertilizers, which attract aphids.",
        severity: "moderate",
        affectedCrops: ["okra", "pepper", "cabbage", "basil"],
        imageUrl: ""
    },
    {
        name: "Root Rot",
        type: "disease",
        affectedCategories: ["tubers"],
        symptoms: ["wilting", "rotting_roots", "yellow_leaves", "smelly_soil", "stunted_growth"],
        description: "A soil-borne fungal disease favored by high soil moisture and poor drainage. It causes roots, tubers, or stem bases to decay, causing plant wilt and death.",
        organicControl: "Improve drainage, mount high ridges, rogue infected crops immediately, and solarize the soil before planting.",
        chemicalControl: "Apply soil drenches of copper oxychloride or Mancozeb-based fungicides (e.g., Forcezeb) around early infection areas.",
        prevention: "Select well-drained soils, avoid waterlogged fields, and use clean seed tubers for propagation.",
        severity: "high",
        affectedCrops: ["yam", "cassava", "sweet_potato"],
        imageUrl: ""
    },
    {
        name: "Striga Weed",
        type: "pest",
        affectedCategories: ["grains"],
        symptoms: ["stunted_growth", "purple_flowers", "yellow_leaves", "wilting"],
        description: "A parasitic flowering weed (Striga hermonthica, witchweed) that attaches to the roots of host crops, depleting nutrients and causing severe stunting and discoloration.",
        organicControl: "Handpull Striga plants before they produce purple flowers. Apply manure or organic compost to increase nitrogen levels.",
        chemicalControl: "Apply pre-emergence herbicides like Atrazine (Atraforce) or perform directed post-emergence herbicide sprays using 2,4-D.",
        prevention: "Practice crop rotation with trap crops (e.g., soybean, groundnut, cotton) and use Striga-tolerant maize seed varieties.",
        severity: "high",
        affectedCrops: ["maize", "sorghum", "millet"],
        imageUrl: ""
    },
    {
        name: "Mealybugs",
        type: "pest",
        affectedCategories: ["fruits", "tubers"],
        symptoms: ["white_patches", "sticky_residue", "leaf_curling", "fruit_drop"],
        description: "Sucking pests covered with a white, waxy secretion. They stunt plant shoots, cause leaf distortion, and lead to premature dropping of fruits.",
        organicControl: "Apply soap-oil emulsion, spray high-pressure water to wash off mealybugs, or apply neem oil extracts.",
        chemicalControl: "Spray organophosphate or pyrethroid insecticides, such as Dimethoate (Dimeforce) or Chlorpyrifos-Cypermethrin blends (e.g., Best Action, G-Force).",
        prevention: "Prune touch-branches of neighboring trees, control ants that farm/protect mealybugs, and maintain clean farm borders.",
        severity: "moderate",
        affectedCrops: ["citrus", "mango", "pawpaw", "cassava"],
        imageUrl: ""
    },
    {
        name: "Powdery Mildew",
        type: "disease",
        affectedCategories: ["herbs", "vegetables"],
        symptoms: ["white_patches", "leaf_spots", "leaf_curling", "wilting"],
        description: "A fungal disease visible as white, powdery spots on leaves and stems. Affected leaves may turn yellow, curl up, and drop prematurely.",
        organicControl: "Spray with sulfur-based organic powders, baking soda mixtures, or a diluted milk-water spray. Ensure plants get sufficient sunlight.",
        chemicalControl: "Spray wettable sulfur fungicides (e.g., Sulfox) or triazole-based fungicides (such as Hexaconazole or Carbendazim).",
        prevention: "Avoid overhead irrigation, select sunny planting locations, and prune dense crops to allow good airflow.",
        severity: "moderate",
        affectedCrops: ["ginger", "garlic", "basil", "cucumber"],
        imageUrl: ""
    },
    {
        name: "Maize Streak Virus",
        type: "disease",
        affectedCategories: ["grains"],
        symptoms: ["leaf_streaks", "yellow_leaves", "stunted_growth", "poor_yield"],
        description: "A viral disease spread by leafhoppers (Cicadulina spp.) causing yellowish-white streaks parallel to leaf veins, leading to stunting and sterile cobs.",
        organicControl: "Rogue out and destroy infected maize shoots immediately. Intercrop with legumes to break vector feeding patterns.",
        chemicalControl: "No chemical solution for the virus. Treat seeds with systemic insecticides or spray foliage with Imidacloprid to control leafhoppers.",
        prevention: "Plant streak-resistant maize hybrids (e.g., Oba Super varieties) and clear weeds/grasses around fields.",
        severity: "high",
        affectedCrops: ["maize", "wheat"],
        imageUrl: ""
    },
    {
        name: "Bacterial Wilt",
        type: "disease",
        affectedCategories: ["cash_crops", "vegetables"],
        symptoms: ["wilting", "rotting_stems", "yellow_leaves", "sudden_collapse"],
        description: "A destructive soil-borne bacterial disease (Ralstonia solanacearum) that blocks vascular tissues, causing leaves to wilt rapidly and plants to collapse while remaining green.",
        organicControl: "Solarize the soil before planting, construct high planting beds, and apply biocontrol inoculants like Trichoderma.",
        chemicalControl: "Extremely difficult to control chemically. Apply copper-based bactericides (e.g., Kocide, Champ) to suppress surface spread.",
        prevention: "Avoid planting in infected soil, use disease-free seeds or seedlings, and sanitize tools after working in each sector.",
        severity: "high",
        affectedCrops: ["cocoa", "ginger", "potato", "tomato"],
        imageUrl: ""
    }
]

const cropAdvisorySeedData = [
    {
        category: "grains",
        name: "Grains & Cereals",
        icon: "🌾",
        examples: "maize, rice, sorghum, millet, wheat",
        soilPrep: "Till soil to a depth of 20-30cm. Mix in well-rotted poultry manure or organic compost. Ensure proper drainage and construct ridges for wet-season sowing.",
        plantingSeason: "Early season (March/April in South, May/June in North) and late season (August in South).",
        spacing: "25cm between plants, 75cm between rows (for maize).",
        watering: "Needs 25-50mm of water weekly. Ensure adequate moisture during tasseling and grain filling stage.",
        fertilizer: "Apply NPK 15-15-15 at planting. Top-dress with Urea at 4-6 weeks after planting (knee-high stage).",
        harvestSigns: "Leaves and husks turn yellow and dry. Kernels become hard and moisture content drops below 15%.",
        storage: "Dry thoroughly under the sun. Store in clean, moisture-proof bags or airtight silos. Use hermetic bags (PICS bags) to prevent weevils.",
        commonPests: ["Fall Armyworm", "Maize Weevil", "Stem Borers", "Striga Weed"]
    },
    {
        category: "tubers",
        name: "Tubers & Roots",
        icon: "🥔",
        examples: "cassava, yam, cocoyam, sweet potato",
        soilPrep: "Build high ridges or loose soil mounds (about 50-75cm high) to allow deep root expansion. Incorporate compost or decomposed organic matter.",
        plantingSeason: "For cassava: April to October. For yam: November to March (early) or April/May (late).",
        spacing: "1m by 1m for cassava (10,000 stands per hectare); 1m by 1m for yam mounds.",
        watering: "Moderate, consistent moisture. Drought-tolerant once established but needs good drainage to prevent rot during heavy rains.",
        fertilizer: "Apply potassium-rich fertilizer (NPK 12-12-17 or wood ash) at 8-10 weeks after planting to boost tuber bulk.",
        harvestSigns: "Leaves begin to turn yellow and dry up. Soil around the base of the plant cracks as tubers expand.",
        storage: "Cassava must be processed within 24-48 hours of harvest. Yam can be stored in cool, well-ventilated traditional yam barns.",
        commonPests: ["Mealybugs", "Root Rot", "Cassava Mosaic Disease", "Yam Nematodes"]
    },
    {
        category: "legumes",
        name: "Legumes & Pulses",
        icon: "🫘",
        examples: "beans, cowpea, soybeans, groundnut",
        soilPrep: "Till to a fine tilth. Legumes prefer well-drained, sandy-loam soils. Avoid excessively fertile soil which promotes leafy growth over podding.",
        plantingSeason: "Double cropping: June/July (early) and late August/September (main season).",
        spacing: "20cm between plants, 75cm between rows.",
        watering: "Needs moderate watering. Critical period is flowering and pod-filling; moisture stress now drastically cuts yield.",
        fertilizer: "Apply single superphosphate (SSP) fertilizer to stimulate root nodules and nitrogen fixation.",
        harvestSigns: "Pods turn yellow, brown and dry. Seeds rattle inside the pods when shaken.",
        storage: "Thresh and dry thoroughly. Store in air-tight containers or treat with neem seed powder. PICS bags are highly recommended.",
        commonPests: ["Pod Borer", "Aphids", "Thrips", "Storage Weevils"]
    },
    {
        category: "vegetables",
        name: "Vegetables",
        icon: "🍅",
        examples: "tomatoes, peppers, okra, onions, cabbage, cucumber",
        soilPrep: "Prepare raised beds mixed with rich organic compost. Soil should be rich, loamy, and free-draining. Solarize soil to kill pathogens.",
        plantingSeason: "Year-round with irrigation. Main rain-fed season is May to September.",
        spacing: "45cm between plants, 60cm between rows (for tomatoes/peppers).",
        watering: "Requires regular, deep watering (especially for tomatoes and cucumbers). Avoid wetting the leaves to prevent fungal infections.",
        fertilizer: "Apply balanced NPK 15-15-15 at transplanting. Apply calcium nitrate to prevent blossom end rot in tomatoes.",
        harvestSigns: "Fruits turn bright red, yellow or orange (tomatoes/peppers); okra pods are tender and snap easily.",
        storage: "Keep in a cool, shaded area. Use immediately or process into paste/dry forms. Store cucumbers and leafy greens in refrigeration.",
        commonPests: ["Tomato Blight", "Aphids", "Whiteflies", "Fruit Borers", "Bacterial Wilt"]
    },
    {
        category: "plantains",
        name: "Plantains & Bananas",
        icon: "🍌",
        examples: "plantain, banana",
        soilPrep: "Dig deep pits (60cm x 60cm x 60cm). Mix topsoil with abundant organic manure (poultry or cow dung) and wood ash before planting.",
        plantingSeason: "Onset of rainy season (April to June) to allow establishment before dry season.",
        spacing: "2m between plants, 3m between rows.",
        watering: "Highly water-demanding. Apply deep mulching around pseudo-stems to conserve moisture. Irrigate during dry months.",
        fertilizer: "Apply high-nitrogen NPK fertilizer during vegetative growth, and high-potassium fertilizer when flowering starts.",
        harvestSigns: "Deep green fruits turn slightly light green; the top leaves begin to yellow; fruit angles become rounded.",
        storage: "Store bunches in a cool, ventilated shade. Avoid stacking to prevent bruising and premature ripening.",
        commonPests: ["Black Sigatoka", "Banana Weevil", "Nematodes"]
    },
    {
        category: "fruits",
        name: "Fruits & Orchards",
        icon: "🍊",
        examples: "mango, citrus, pawpaw, pineapple, watermelon",
        soilPrep: "Dig wide planting holes (60-80cm diameter). Fill with organic compost mixed with phosphate fertilizer to encourage deep root systems.",
        plantingSeason: "Best planted at the beginning of the rainy season (May/June) for establishment.",
        spacing: "Varies by crop. Watermelon: 1.5m by 1.5m; Citrus/Mango: 6m by 6m.",
        watering: "Water deeply during establishment. Watermelon needs consistent watering until fruit ripening when watering should be reduced.",
        fertilizer: "Apply organic manure annually. Top-dress with potassium-rich fertilizer during fruit-set to improve fruit sweetness and size.",
        harvestSigns: "Watermelon: yellow ground spot, dull thud sound when tapped. Citrus/Mango: skin color transitions from green to yellow/orange.",
        storage: "Harvest with stems attached. Store in crates in a cool, well-ventilated environment.",
        commonPests: ["Fruit Flies", "Mealybugs", "Scale Insects", "Anthracnose"]
    },
    {
        category: "cash_crops",
        name: "Cash Crops",
        icon: "🌴",
        examples: "cocoa, oil palm, rubber, cotton, sugarcane, ginger",
        soilPrep: "Clear land with minimal tillage to prevent erosion. Prepare planting basins or nursery bags. Cocoa requires light shade trees.",
        plantingSeason: "Transplant cocoa and oil palm seedlings in May/June at the start of steady rains.",
        spacing: "Cocoa: 3m by 3m; Oil Palm: 9m by 9m triangular spacing.",
        watering: "Ensure consistent moisture during the nursery stage and first two years in the field. Ginger needs regular watering in dry spells.",
        fertilizer: "Apply specialized cocoa/oil palm fertilizers high in potassium and boron before and after the peak wet seasons.",
        harvestSigns: "Cocoa pods turn bright yellow or orange and make a hollow sound when tapped. Ginger leaves turn yellow and die back.",
        storage: "Cocoa: ferment beans for 5-7 days and dry on raised mats. Store in clean jute bags in a dry, ventilated warehouse.",
        commonPests: ["Black Pod Disease", "Bacterial Wilt", "Capsids", "Stem Borers"]
    },
    {
        category: "herbs",
        name: "Herbs & Spices",
        icon: "🌿",
        examples: "ginger, turmeric, garlic, basil, scent leaf",
        soilPrep: "Loosen soil deeply to a fine tilth. Construct raised beds with rich loamy soil and poultry manure. Ensure excellent drainage.",
        plantingSeason: "March/April at the start of the rains.",
        spacing: "Ginger/Turmeric: 15cm by 30cm; Basil: 30cm by 30cm.",
        watering: "Moderate but consistent watering. Waterlogged soil will cause rhizome rot in ginger and turmeric.",
        fertilizer: "Apply organic compost tea or light NPK 15-15-15 fertilizer at 4 and 8 weeks.",
        harvestSigns: "Basil: leaves are lush and ready for pinching. Ginger/Turmeric: foliage yellows and dries up completely.",
        storage: "Dry herbs in shade to retain essential oils. Store rhizomes (ginger/turmeric) in cool, dry sand or ventilated crates.",
        commonPests: ["Powdery Mildew", "Root Rot", "Nematodes", "Mealybugs"]
    }
]

const seedAdvisoryData = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is not set in environment variables")
        }

        console.log("Connecting to MongoDB...")
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB connected successfully")

        console.log("Clearing existing PestDisease collection...")
        await PestDisease.deleteMany({})
        console.log("PestDisease collection cleared")

        console.log(`Inserting ${pestDiseaseSeedData.length} pest/disease records...`)
        const createdPests = await PestDisease.insertMany(pestDiseaseSeedData)
        console.log(`✅ Successfully seeded ${createdPests.length} pest/disease records!`)

        console.log("Clearing existing CropAdvisory collection...")
        await CropAdvisory.deleteMany({})
        console.log("CropAdvisory collection cleared")

        console.log(`Inserting ${cropAdvisorySeedData.length} crop advisory records...`)
        const createdAdvisories = await CropAdvisory.insertMany(cropAdvisorySeedData)
        console.log(`✅ Successfully seeded ${createdAdvisories.length} crop advisory records!`)

        process.exit(0)
    } catch (error) {
        console.error("❌ Seeding failed:", error.message)
        process.exit(1)
    }
}

seedAdvisoryData()
