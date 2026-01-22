const express = require('express');
const MapData = require('../models/MapData');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Create node
router.post('/', authMiddleware, async (req, res) => {
    try {
        const { id, x, y, label } = req.body;

        if (!id || x === undefined || y === undefined) {
            return res.status(400).json({ error: 'Node id, x, and y are required' });
        }

        const mapData = await MapData.findOne({ industryId: req.user.industryId });

        // Check if node ID already exists
        if (mapData.nodes.some(node => node.id === id)) {
            return res.status(400).json({ error: 'Node ID already exists' });
        }

        mapData.nodes.push({ id, x, y, label: label || '' });
        await mapData.save();

        res.status(201).json({
            message: 'Node created successfully',
            node: { id, x, y, label: label || '' }
        });
    } catch (error) {
        console.error('Create node error:', error);
        res.status(500).json({ error: 'Failed to create node' });
    }
});

// Update node
router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const { x, y, label } = req.body;

        const mapData = await MapData.findOne({ industryId: req.user.industryId });

        const nodeIndex = mapData.nodes.findIndex(node => node.id === id);
        if (nodeIndex === -1) {
            return res.status(404).json({ error: 'Node not found' });
        }

        // Update node properties
        if (x !== undefined) mapData.nodes[nodeIndex].x = x;
        if (y !== undefined) mapData.nodes[nodeIndex].y = y;
        if (label !== undefined) mapData.nodes[nodeIndex].label = label;

        await mapData.save();

        res.json({
            message: 'Node updated successfully',
            node: mapData.nodes[nodeIndex]
        });
    } catch (error) {
        console.error('Update node error:', error);
        res.status(500).json({ error: 'Failed to update node' });
    }
});

// Delete node
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;

        const mapData = await MapData.findOne({ industryId: req.user.industryId });

        const nodeIndex = mapData.nodes.findIndex(node => node.id === id);
        if (nodeIndex === -1) {
            return res.status(404).json({ error: 'Node not found' });
        }

        // Remove node
        mapData.nodes.splice(nodeIndex, 1);

        // Remove all edges connected to this node
        mapData.edges = mapData.edges.filter(
            edge => edge.from !== id && edge.to !== id
        );

        // Clear delivery node if it was this node
        if (mapData.deliveryNodeId === id) {
            mapData.deliveryNodeId = null;
        }

        await mapData.save();

        res.json({ message: 'Node and connected edges deleted successfully' });
    } catch (error) {
        console.error('Delete node error:', error);
        res.status(500).json({ error: 'Failed to delete node' });
    }
});

// Connect nodes (create edge)
router.post('/connect', authMiddleware, async (req, res) => {
    try {
        const { from, to } = req.body;

        if (!from || !to) {
            return res.status(400).json({ error: 'Both from and to node IDs are required' });
        }

        const mapData = await MapData.findOne({ industryId: req.user.industryId });

        // Verify both nodes exist
        const fromExists = mapData.nodes.some(node => node.id === from);
        const toExists = mapData.nodes.some(node => node.id === to);

        if (!fromExists || !toExists) {
            return res.status(404).json({ error: 'One or both nodes not found' });
        }

        // Check if edge already exists
        const edgeExists = mapData.edges.some(
            edge => (edge.from === from && edge.to === to) ||
                (edge.from === to && edge.to === from)
        );

        if (edgeExists) {
            return res.status(400).json({ error: 'Edge already exists' });
        }

        mapData.edges.push({ from, to });
        await mapData.save();

        res.status(201).json({
            message: 'Nodes connected successfully',
            edge: { from, to }
        });
    } catch (error) {
        console.error('Connect nodes error:', error);
        res.status(500).json({ error: 'Failed to connect nodes' });
    }
});

// Disconnect nodes (delete edge)
router.post('/disconnect', authMiddleware, async (req, res) => {
    try {
        const { from, to } = req.body;

        if (!from || !to) {
            return res.status(400).json({ error: 'Both from and to node IDs are required' });
        }

        const mapData = await MapData.findOne({ industryId: req.user.industryId });

        const edgeIndex = mapData.edges.findIndex(
            edge => (edge.from === from && edge.to === to) ||
                (edge.from === to && edge.to === from)
        );

        if (edgeIndex === -1) {
            return res.status(404).json({ error: 'Edge not found' });
        }

        mapData.edges.splice(edgeIndex, 1);
        await mapData.save();

        res.json({ message: 'Nodes disconnected successfully' });
    } catch (error) {
        console.error('Disconnect nodes error:', error);
        res.status(500).json({ error: 'Failed to disconnect nodes' });
    }
});

// Set delivery node
router.put('/delivery', authMiddleware, async (req, res) => {
    try {
        const { nodeId } = req.body;

        const mapData = await MapData.findOne({ industryId: req.user.industryId });

        // Verify node exists if nodeId is provided
        if (nodeId) {
            const nodeExists = mapData.nodes.some(node => node.id === nodeId);
            if (!nodeExists) {
                return res.status(404).json({ error: 'Node not found' });
            }
        }

        mapData.deliveryNodeId = nodeId || null;
        await mapData.save();

        res.json({
            message: nodeId ? 'Delivery node set successfully' : 'Delivery node cleared',
            deliveryNodeId: mapData.deliveryNodeId
        });
    } catch (error) {
        console.error('Set delivery node error:', error);
        res.status(500).json({ error: 'Failed to set delivery node' });
    }
});

module.exports = router;
