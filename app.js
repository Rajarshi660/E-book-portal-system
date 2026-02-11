require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

// --- VIEW ENGINE SETUP ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// --- MIDDLEWARE ---
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// --- DATABASE CONNECTION ---
const dbURI = process.env.DB_URI || 'mongodb://localhost:27017/ebook_portal'; 
mongoose.connect(dbURI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('MongoDB Connection Error:', err));

// --- ROUTES ---

// 1. Landing Page
app.get('/', (req, res) => {
    res.render('landing');
});

// 2. Login Page
app.get('/login', (req, res) => {
    res.render('login');
});

// 3. Signup Page
app.get('/signup', (req, res) => {
    res.render('signup');
});

// Handle POST requests (Placeholders for now)
app.post('/login', (req, res) => {
    console.log('Login attempt:', req.body);
    res.send('Login logic will be handled here.');
});

app.post('/signup', (req, res) => {
    console.log('Signup attempt:', req.body);
    res.send('Account creation logic will be handled here.');
});

// --- START SERVER ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});