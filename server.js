// ecommerce-backend/server.js
// 1. Load environment variables first (MANDATORY for security and settings)
require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
// Use the port from .env or default to 5000
const PORT = process.env.PORT || 5000; 

// Middleware Setup
app.use(cors()); 
app.use(express.json()); // Allows the app to read incoming JSON data (for API body)

// 2. Import and use the Product Routes (Experiment 7 Core: Traffic Cop)
const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes); 

// 3. MongoDB Connection (Experiment 5 Core)
// The process.env.MONGO_URI is loaded from your .env file
mongoose.connect(process.env.MONGO_URI, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => {
        console.error('MongoDB connection error:', err);
        // Exit process if connection fails
        process.exit(1); 
    });

// 4. Simple test route (for checking if the server is alive)
app.get('/', (req, res) => {
    res.send('Server is running! Ready for API routes.');
});

// 5. Start the Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});