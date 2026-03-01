const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
    type: { type: String, required: true },
    description: { type: String, required: true },
    priority: { type: String, default: "Low" },
    aiDetected: { type: Boolean, default: false },
    image: { type: String, default: null },
    location: {
        lat: Number,
        lon: Number
    },
    status: { type: String, default: "Pending" }
}, { timestamps: true });

module.exports = mongoose.model("Report", reportSchema);