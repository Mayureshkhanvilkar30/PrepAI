const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Mongoose model import kela

const router = express.Router();

// 🟢 1. SIGNUP API (Navin user register karnyasathi)
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check jar user aadhi pasun asel tar
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "Bhava, ha Email aadhi pasun register aahe!" });
        }

        // Password Hash (Encrypt) karne
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Navin User database madhe save karne
        user = new User({
            name,
            email,
            password: hashedPassword
        });
        await user.save();

        // JWT Token Generate karne
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.status(201).json({ 
            message: "User successfully created! 🎉", 
            token, 
            user: { id: user._id, name: user.name, email: user.email } 
        });

    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
});

// 🔵 2. LOGIN API (Junya user la login karnyasathi)
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // User shodhane
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Email kiva Password chukicha aahe!" });
        }

        // Password compare karne
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Email kiva Password chukicha aahe!" });
        }

        // JWT Token Generate karne
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.status(200).json({ 
            message: "Login Successful! 🚀", 
            token, 
            user: { id: user._id, name: user.name, email: user.email } 
        });

    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
});

module.exports = router;