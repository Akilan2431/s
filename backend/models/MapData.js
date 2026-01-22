const mongoose = require('mongoose');

const nodeSchema = new mongoose.Schema({
    id: { type: String, required: true },
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    label: { type: String, default: '' }
}, { _id: false });

const edgeSchema = new mongoose.Schema({
    from: { type: String, required: true },
    to: { type: String, required: true }
}, { _id: false });

const mapDataSchema = new mongoose.Schema({
    industryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Industry',
        required: true,
        unique: true
    },
    mapImagePath: {
        type: String,
        default: null
    },
    nodes: {
        type: [nodeSchema],
        default: []
    },
    edges: {
        type: [edgeSchema],
        default: []
    },
    deliveryNodeId: {
        type: String,
        default: null
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update timestamp before saving
mapDataSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('MapData', mapDataSchema);
