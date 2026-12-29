function WorkoutItem({ workout, onEdit, onDelete }){
    const volume = workout.sets*workout.reps*workout.weight;
    const dateLabel = new Date(workout.createdAt).toLocaleDateString();

    return (
        <div className="workout-card">
            <div>
                <div>
                    <span className="badge">{workout.muscleGroup}</span>
                    <small>{dateLabel}</small>
                </div>
                <h3>{workout.exercise}</h3>
                <p className="workout-meta">
                    {workout.sets} sets x {workout.reps} reps
                    {workout.weight > 0
                        ? ` @ ${workout.weight} kg (${volume} kg total)`
                        : ' (Bodyweight)'}
                </p>
                {workout.notes && <p className="workout-notes">{workout.notes}</p>}
            </div>

            <div className="card-actions">
                <button className="btn-secondary" onClick={() => onEdit(workout)}>
                    Edit
                </button>
                <button className="btn-delete" onClick={() => onDelete(workout._id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default WorkoutItem;