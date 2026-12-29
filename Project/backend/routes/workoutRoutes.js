import express from 'express';
import {
    getWorkouts,
    setWorkout,
    updateWorkout,
    deleteWorkout,
} from '../controllers/workoutController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// all workout routes need a valid token
router.route('/').get(protect, getWorkouts).post(protect, setWorkout);
router.route('/:id').put(protect, updateWorkout).delete(protect, deleteWorkout);

export default router;