const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res) => {
    const { name, email, password, role } = req.body;

    if (!email.endsWith("@gmail.com")) {
        return res.json({ success: false, message: "Email must be @gmail.com" });
    }

    const hashed = await bcrypt.hash(password, 10);

    try {
        const user = new User({ name, email, password: hashed, role });
        await user.save();
        res.json({ success: true });
    } catch {
        res.json({ success: false, message: "User already exists" });
    }
});

router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.json({ success: false, message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ success: false, message: "Invalid password" });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);

    res.json({ success: true, token, role: user.role });
});

module.exports = router;