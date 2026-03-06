const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((error) => {
    console.error("MongoDB Connection Failed:", error);
});

// Basic Route
app.get('/', (req, res) => {
    res.send('AI Recruitment API is running...');
});

// Mock Application Status Route
app.get('/api/status', (req, res) => {
    const { email } = req.query;

    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    // Mock response (temporary until DB integration)
    res.json({
        name: "Applicant Name",
        email: email,
        score: 82,
        status: "Shortlisted"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});