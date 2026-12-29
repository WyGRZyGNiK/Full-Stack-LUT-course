import { useState, useEffect } from 'react';

const MUSCLE_GROUPS = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'];

const initialForm = {
    exercise: '',
    muscleGroup: 'Chest',
    sets: '',
    reps: '',
    weight: '',
    notes: '',
};

function WorkoutForm({ onAdd, onUpdate, editingWorkout, onCancelEdit }){
    const [formData, setFormData] = useState(initialForm);

    //fill form to edit, or reset
    useEffect(() => {
        if (editingWorkout) {
            setFormData({
                exercise: editingWorkout.exercise,
                muscleGroup: editingWorkout.muscleGroup,
                sets: String(editingWorkout.sets),
                reps: String(editingWorkout.reps),
                weight: String(editingWorkout.weight),
                notes: editingWorkout.notes || '',
            });
        } else {
            setFormData(initialForm);
        }
    }, [editingWorkout]);

    const onChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        if(!formData.exercise.trim()) return;

        // convert string inputs to numbers
        const payload = {
            exercise: formData.exercise.trim(),
            muscleGroup: formData.muscleGroup,
            sets: Number(formData.sets),
            reps: Number(formData.reps),
            weight: formData.weight === '' ? 0 : Number(formData.weight),
            notes: formData.notes.trim(),
        };

        const success = editingWorkout ? await onUpdate(editingWorkout._id, payload) : await onAdd(payload);
        if (success) {
            setFormData(initialForm);
        }
    };

    return (
        <section>
            <h2>{editingWorkout ? 'Edit Workout' : 'Add Workout'}</h2>
            <form onSubmit={onSubmit}>
                <input
                    type="text"
                    name="exercise"
                    value={formData.exercise}
                    placeholder="Exercise name (e.g. Bench Press)"
                    onChange={onChange}
                    required
                />

                <select
                    name="muscleGroup"
                    value={formData.muscleGroup}
                    onChange={onChange}
                >
                    {MUSCLE_GROUPS.map((group) => (
                        <option key={group} value={group}>
                            {group}
                        </option>
                    ))}
                </select>

                <div className="form-row">
                    <input
                        type="number"
                        name="sets"
                        min="1"
                        value={formData.sets}
                        placeholder="Sets"
                        onChange={onChange}
                        required
                    />
                    <input
                        type="number"
                        name="reps"
                        min="1"
                        value={formData.reps}
                        placeholder="Reps"
                        onChange={onChange}
                        required
                    />
                    <input
                        type="number"
                        name="weight"
                        min="0"
                        step="0.5"
                        value={formData.weight}
                        placeholder="Weight (kg)"
                        onChange={onChange}
                    />
                </div>

                <input
                    type="text"
                    name="notes"
                    value={formData.notes}
                    placeholder="Notes (optional)"
                    onChange={onChange}
                />

                <div className="form-actions">
                    <button type="submit">
                        {editingWorkout ? 'Save Changes' : 'Add Exercise'}
                    </button>
                    {editingWorkout && (
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={onCancelEdit}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </section>
    );
}

export default WorkoutForm;