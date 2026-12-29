import mongoose from 'mongoose';
import Workout, { MUSCLE_GROUPS } from '../models/workoutModel.js';

const cleanText = (text) => typeof text === 'string' ? text.trim().replace(/\s+/g, ' ') : '';

// @desc Get workouts for logged-in user
// @route GET /api/workouts
export const getWorkouts = async (req, res) =>{
    const workouts = await Workout.find({ user: req.user.id }).sort({
        createdAt: -1, // newest
    });
    res.status(200).json(workouts);
};

// @desc Create a new workout entry
// @route POST /api/workouts
export const setWorkout = async (req, res) => {
    const { exercise, muscleGroup, sets, reps, weight, notes } = req.body || {};

    if (!exercise || !exercise.trim() || !muscleGroup || sets === undefined || reps === undefined){
        res.status(400);
        throw new Error('Please fill in exercise, muscle group, sets and reps');
    }

    if (!MUSCLE_GROUPS.includes(muscleGroup)) {
        res.status(400);
        throw new Error('Invalid muscle group');
    }

    const setsNum = Number(sets);
    const repsNum = Number(reps);
    const weightNum = weight === undefined || weight === '' ? 0 : Number(weight);

    if (Number.isNaN(setsNum) || setsNum < 1) {
        res.status(400);
        throw new Error('Sets must be at least 1');
    }

    if (Number.isNaN(repsNum) || repsNum < 1) {
        res.status(400);
        throw new Error('Reps must be at least 1');
    }

    if (Number.isNaN(weightNum) || weightNum < 0) {
        res.status(400);
        throw new Error('Weight cannot be negative');
    }

    const workout = await Workout.create({
        user: req.user.id,
        exercise: cleanText(exercise),
        muscleGroup,
        sets: setsNum,
        reps: repsNum,
        weight: weightNum,
        notes: cleanText(notes) || '',
    });

    res.status(201).json(workout);
};

// @desc Update a workout entry
// @route PUT /api/workouts/:id
export const updateWorkout = async (req,res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        res.status(400);
        throw new Error('Invalid workout id');
    }

    const workout = await Workout.findById(req.params.id);

    if (!workout) {
        res.status(404);
        throw new Error('Workout not found');
    }

    if (!req.user || workout.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    const { exercise, muscleGroup, sets, reps, weight, notes } = req.body || {};

    const updatedData = {
        exercise: exercise !== undefined ? cleanText(exercise) : workout.exercise,
        muscleGroup: muscleGroup !== undefined ? muscleGroup : workout.muscleGroup,
        sets: sets !== undefined && sets !== '' ? Number(sets) : workout.sets,
        reps: reps !== undefined && reps !== '' ? Number(reps) : workout.reps,
        weight: weight !== undefined && weight !== '' ? Number(weight) : workout.weight,
        notes: notes !== undefined ? cleanText(notes) : workout.notes,
    };

    if (!updatedData.exercise || !updatedData.exercise.trim()) {
        res.status(400);
        throw new Error('Exercise name cannot be empty');
    }

    if (!MUSCLE_GROUPS.includes(updatedData.muscleGroup)) {
        res.status(400);
        throw new Error('Invalid muscle group');
    }

    if (Number.isNaN(updatedData.sets) || updatedData.sets < 1) {
        res.status(400);
        throw new Error('Sets must be at least 1');
    }

    if (Number.isNaN(updatedData.reps) || updatedData.reps < 1) {
        res.status(400);
        throw new Error('Reps must be at least 1');
    }

    if (Number.isNaN(updatedData.weight) || updatedData.weight < 0) {
        res.status(400);
        throw new Error('Weight cannot be negative');
    }

    const updatedWorkout = await Workout.findByIdAndUpdate(
        req.params.id,
        updatedData,
        { new: true, runValidators: true }
    );

    res.status(200).json(updatedWorkout);
};

// @desc Delete a workout entry
// @route DELETE /api/workouts/:id
export const deleteWorkout = async (req,res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        res.status(400);
        throw new Error('Invalid workout id');
    }

    const workout = await Workout.findById(req.params.id);

    if (!workout) {
        res.status(404);
        throw new Error('Workout not found');
    }

    if (!req.user || workout.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    await workout.deleteOne();

    res.status(200).json({ id: req.params.id });
};
