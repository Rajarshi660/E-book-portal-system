const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    description: String,
    coverImage: String, // URL or file path
    category: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Book', bookSchema);