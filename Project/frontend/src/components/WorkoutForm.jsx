import { useState } from 'react';

const MUSCLE_GROUPS = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'];

const initialForm = {
    exercise: '',
    muscleGroup: 'Chest',
    sets: '',
    reps: '',
    weight: '',
    notes: '',
};

function WorkoutForm({ onAdd }){
    const [formData, setFormData] = useState(initialForm);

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

        const success = await onAdd(payload);
        if (success) {
            setFormData(initialForm);
        }
    };

    return (
        <section>
            <h2>Add Workout</h2>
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

                <button type="submit">Add Exercise</button>
            </form>
        </section>
    );
}

export default WorkoutForm;