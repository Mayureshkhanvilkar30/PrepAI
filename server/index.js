require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer'); // 🟢 Multer add kela
const authRoutes = require('./routes/authRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// 🟢 Multer Setup
const upload = multer({ dest: 'uploads/' });

// MongoDB Connection Logic
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('🟢 MongoDB Connected Successfully! 🗄️'))
    .catch((error) => console.log('🔴 MongoDB Connection Error:', error));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);

// 🟢 File Upload Route
app.post('/api/upload', upload.single('resume'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }
    res.json({ 
        message: 'File uploaded successfully!', 
        filePath: req.file.path 
    });
});

// Test Route
app.get('/', (req, res) => {
    res.send('PrepAI Backend is completely running! 🤖');
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});