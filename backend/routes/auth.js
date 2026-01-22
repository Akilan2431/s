const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Industry = require('../models/Industry');
const MapData = require('../models/MapData');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Signup - Create new industry and admin user
router.post('/signup', async (req, res) => {
    try {
        const { industryName, email, password } = req.body;

        // Validate input
        if (!industryName || !email || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        // Check if industry exists
        const existingIndustry = await Industry.findOne({ name: industryName });
        if (existingIndustry) {
            return res.status(400).json({ error: 'Industry name already exists' });
        }

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'Email already registered' });
        }

        // Create industry
        const industry = new Industry({ name: industryName });
        await industry.save();

        // Create admin user
        const user = new User({
            email,
            password,
            role: 'admin',
            industryId: industry._id
        });
        await user.save();

        // Create empty map data for industry
        const mapData = new MapData({ industryId: industry._id });
        await mapData.save();

        // Generate JWT
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            message: 'Industry and user created successfully',
            token,
            user: {
                email: user.email,
                role: user.role,
                industryName: industry.name
            }
        });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ error: 'Server error during signup' });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        // Find user
        const user = await User.findOne({ email }).populate('industryId');
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Generate JWT
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                email: user.email,
                role: user.role,
                industryName: user.industryId.name
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Server error during login' });
    }
});

// Get current user info
router.get('/me', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).populate('industryId');
        res.json({
            email: user.email,
            role: user.role,
            industryName: user.industryId.name,
            industryId: user.industryId._id
        });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
