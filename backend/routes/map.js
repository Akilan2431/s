const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const MapData = require('../models/MapData');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Configure multer for file upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, '../uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const filename = `${req.user.industryId}_${Date.now()}${ext}`;
        cb(null, filename);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only PNG and JPG images are allowed'), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Upload map image
router.post('/upload', authMiddleware, upload.single('map'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const mapData = await MapData.findOne({ industryId: req.user.industryId });

        // Delete old map file if exists
        if (mapData.mapImagePath) {
            const oldPath = path.join(__dirname, '..', mapData.mapImagePath);
            if (fs.existsSync(oldPath)) {
                fs.unlinkSync(oldPath);
            }
        }

        // Update map path
        mapData.mapImagePath = `/uploads/${req.file.filename}`;
        await mapData.save();

        res.json({
            message: 'Map uploaded successfully',
            mapPath: mapData.mapImagePath
        });
    } catch (error) {
        console.error('Map upload error:', error);
        res.status(500).json({ error: 'Failed to upload map' });
    }
});

// Get map data
router.get('/', authMiddleware, async (req, res) => {
    try {
        const mapData = await MapData.findOne({ industryId: req.user.industryId });

        if (!mapData) {
            return res.status(404).json({ error: 'Map data not found' });
        }

        res.json({
            mapImagePath: mapData.mapImagePath,
            nodes: mapData.nodes,
            edges: mapData.edges,
            deliveryNodeId: mapData.deliveryNodeId
        });
    } catch (error) {
        console.error('Get map error:', error);
        res.status(500).json({ error: 'Failed to retrieve map data' });
    }
});

// Delete map
router.delete('/', authMiddleware, async (req, res) => {
    try {
        const mapData = await MapData.findOne({ industryId: req.user.industryId });

        if (mapData.mapImagePath) {
            const filePath = path.join(__dirname, '..', mapData.mapImagePath);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        mapData.mapImagePath = null;
        await mapData.save();

        res.json({ message: 'Map deleted successfully' });
    } catch (error) {
        console.error('Delete map error:', error);
        res.status(500).json({ error: 'Failed to delete map' });
    }
});

module.exports = router;
