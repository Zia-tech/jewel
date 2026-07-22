
const mongoose = require('mongoose');

const jewelSchema = new mongoose.Schema({
    Name: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    material: {
        type: String,
        required: true,
    },
    color: {
        type: String,
        required: true,
    },
    style: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    photo: {
        type: String,
        default: null,
    },
    
});
module.exports= mongoose.model('Jewel',jewelSchema);