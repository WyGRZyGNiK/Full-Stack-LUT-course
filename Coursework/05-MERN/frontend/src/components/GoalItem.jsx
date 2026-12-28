function GoalItem({ goal, onDelete }) {
    return (
        <div className="goal">
            <div>
                <small>{new Date(goal.createdAt).toLocaleString()}</small>
                <h3>{goal.text}</h3>
            </div>
            <button onClick={() => onDelete(goal._id)}>X</button>
        </div>
    );
}

export default GoalItem;