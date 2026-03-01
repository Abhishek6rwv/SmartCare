const express = require("express");
const router = express.Router();
const multer = require("multer");
const Report = require("../models/Report");

// ================= MULTER SETUP =================
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "public/uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

// ================= CREATE REPORT =================
router.post("/create", upload.single("image"), async (req, res) => {
    try {
        const { type, description, lat, lon, priority } = req.body;

        let aiDetected = false;
        if (
            type === "Accident" ||
            (description && description.toLowerCase().includes("crash")) ||
            (description && description.toLowerCase().includes("injury"))
        ) {
            aiDetected = true;
        }

        const report = new Report({
            type,
            description,
            priority: priority || "Low",
            aiDetected,
            image: req.file ? req.file.filename : null,
            location: {
                lat: lat ? parseFloat(lat) : null,
                lon: lon ? parseFloat(lon) : null
            },
            status: "Pending"
        });

        await report.save();

        res.json({
            success: true,
            message: "Report submitted successfully"
        });

    } catch (error) {
        console.error("❌ Save Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// ================= GET ALL REPORTS =================
router.get("/all", async (req, res) => {
    try {
        const reports = await Report.find().sort({ createdAt: -1 });
        res.json(reports);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ================= UPDATE STATUS =================
router.put("/update/:id", async (req, res) => {
    try {
        const { status } = req.body;
        const updated = await Report.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        res.json({ success: true, updated });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;