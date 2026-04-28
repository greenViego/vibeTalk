require('dotenv').config(); // 1. Load your API keys from .env
const express = require('express');
const cors = require('cors');
const vibeRoutes = require('./routes/vibeRoutes');

const app = express();

// 2. Middleware
app.use(cors()); // Allows your React frontend to talk to this backend
app.use(express.json()); // Allows the server to read JSON data sent in requests

// 3. Routes
// This prefixes all your vibe routes with /api/vibe
app.use('/api/vibe', vibeRoutes);

// 4. Basic Health Check
app.use('/', (req, res) => {
    res.send('VibeTalk Server is running! 🚀');
});

// 5. Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is vibrating on port ${PORT}`);
});