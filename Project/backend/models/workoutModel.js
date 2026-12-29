import mongoose from 'mongoose';

// export list so app can reuse the same allowed groups
export const MUSCLE_GROUPS = [
    'Chest',
    'Back',
    'Legs',
    'Shoulders',
    'Arms',
    'Core',
];

const workoutSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        exercise: {
            type: String,
            required: [true, 'Please add an exercise name'],
            trim: true,
        },
        muscleGroup: {
            type: String,
            required: [true, 'Please select a muscle group'],
            enum: MUSCLE_GROUPS,
        },
        sets: {
            type: Number,
            required: [true, 'Please add sets'],
            min: [1, 'Sets must be at least 1'],
        },
        reps: {
            type: Number,
            required: [true, 'Please add reps'],
            min: [1, 'Reps must be at least 1'],
        },
        weight: {
            type: Number,
            default: 0, // 0 for bodyweight exercises
            min: [0, 'Weight cannot be negative'],
        },
        notes: {
            type: String,
            default: '',
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model('Workout', workoutSchema);