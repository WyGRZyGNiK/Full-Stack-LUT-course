import { useState } from 'react';

function GoalForm({ onAdd }){
    const [text, setText] = useState('');

    const onSubmit = async (e) => {
        e.preventDefault();
        if(!text.trim()) return;

        const success = await onAdd(text);
        if (success) {
            setText('');
        }
    };

    return (
        <section>
            <form onSubmit={onSubmit}>
                <label htmlFor="text">Goal</label>
                <input
                    type="text"
                    id="text"
                    value={text}
                    placeholder="Add a new goal..."
                    onChange={(e) => setText(e.target.value)}
                />
                <button type="submit">Add Goal</button>
            </form>
        </section>
    );
}

export default GoalForm;