function WorkoutStats({ workouts }) {
    const totalSets = workouts.reduce((sum, item) => sum+item.sets, 0);
    const totalVolume = workouts.reduce((sum, item) => sum + item.sets*item.reps*item.weight, 0);

    return (
        <div className="stats">
            <div className="stat-card">
                <span>Exercises</span>
                <strong>{workouts.length}</strong>
            </div>
            <div className="stat-card">
                <span>Total Sets</span>
                <strong>{totalSets}</strong>
            </div>
            <div className="stat-card">
                <span>Total Volume</span>
                <strong>{totalVolume} kg</strong>
            </div>
        </div>
    );
}

export default WorkoutStats;