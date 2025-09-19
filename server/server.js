import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './Db/db.js';

import authRoutes from './routes/auth.js';

dotenv.config();


const app = express();

app.use(cors());
app.use(express.json());

// Auth routes
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Server is running');
});

app.listen(PORT, async () => {
    try {
        await connectDB();
        console.log(`Server is running on port ${PORT} and connected to MongoDB`);
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error.message);
        process.exit(1);
    }
});