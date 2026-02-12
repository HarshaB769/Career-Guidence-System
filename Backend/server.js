// backend/server.js

const express = require('express');
const cors = require('cors');
const path = require('path');
const { analyzeResponses } = require('./nlp');
const authController = require('./authController');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// --- API Routes ---
// These routes USE the functions imported from authController
app.post('/auth/signup', authController.signup);
app.post('/auth/login', authController.login);
app.post('/analyze', (req, res) => {
    const studentData = req.body;
    if (!studentData.interests || !studentData.strengths) {
        return res.status(400).json({ error: 'Missing required fields.' });
    }
    const recommendation = analyzeResponses(studentData);
    res.json(recommendation);
});


// --- Page Serving Routes ---
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/login.html'));
});

app.get('/login.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/login.html'));
});

app.get('/signup.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/signup.html'));
});


// --- Serve static files like CSS and JS ---
// This must come AFTER your specific page routes
app.use(express.static(path.join(__dirname, '../frontend')));


// --- Start the server ---
app.listen(PORT, () => {
    console.log(`✅ Server is running at http://localhost:${PORT}`);
});