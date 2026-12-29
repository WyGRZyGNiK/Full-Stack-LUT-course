import express from 'express';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import workoutRoutes from './routes/workoutRoutes.js';
import { errorHandler } from './middleware/errorMiddleware.js';

const port = process.env.PORT || 5000;

connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false}));

app.use('/api/users', userRoutes);
app.use('/api/workouts', workoutRoutes);

app.use(errorHandler);

app.listen(port, () => console.log(`Server started on port ${port}`));