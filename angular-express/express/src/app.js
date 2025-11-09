import express from 'express';
import cors from 'cors';
import authRoutes from './routes/AdminAuthRoutes.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('Server is running');
});

export default app;
