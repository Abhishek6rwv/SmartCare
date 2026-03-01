const express = require("express");
const router = express.Router();
const multer = require("multer");
const Report = require("../models/Report");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "public/uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });


// CREATE REPORT
router.post("/create", upload.single("image"), async (req, res) => {

    try {
        const { type, description, lat, lon } = req.body;

        const report = new Report({
            type,
            description,
            image: req.file ? req.file.filename : null,
            location: {
                lat,
                lon
            }
        });

        await report.save();

        res.json({ success: true, message: "Report submitted successfully" });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});


// GET ALL REPORTS (Admin)
router.get("/all", async (req, res) => {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.json(reports);
});

module.exports = router;

// UPDATE STATUS
router.put("/update-status/:id", async (req, res) => {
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