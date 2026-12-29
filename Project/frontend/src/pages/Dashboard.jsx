import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import WorkoutStats from '../components/WorkoutStats';
import WorkoutForm from '../components/WorkoutForm';
import WorkoutItem from '../components/WorkoutItem';

const FILTER_GROUPS = [
    'All',
    'Chest',
    'Back',
    'Legs',
    'Shoulders',
    'Arms',
    'Core',
]

function Dashboard({ user }) {
    const navigate = useNavigate();

    const [workouts, setWorkouts] = useState([]);
    const [editingWorkout, setEditingWorkout] = useState(null);
    const [selectedGroup, setSelectedGroup] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchWorkouts = async () => {
            try{
                setIsLoading(true);

                const res = await fetch('/api/workouts', {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                });
                const data = await res.json();

                if(!res.ok){
                    setError(data.message || 'Failed to load workouts');
                    return;
                }

                setWorkouts(data);
            } catch{
                setError('Server error');
            } finally{
                setIsLoading(false);
            }
        };

        fetchWorkouts();
    }, [user, navigate]);

    const addWorkout = async (workoutData) => {
        setError('');

        try{
            const res = await fetch('/api/workouts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
                body: JSON.stringify(workoutData),
            });
            const data = await res.json();

            if(!res.ok){
                setError(data.message || 'Failed to add workout');
                return false;
            }
            //new entry at first
            setWorkouts((prev) => [data, ...prev]);
            return true;
        } catch{
            setError('Server error');
            return false;
        }
    };

    const updateWorkout = async (id, workoutData) => {
        setError('');
        try{
            const res = await fetch(`/api/workouts/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
                body: JSON.stringify(workoutData),
            });
            const data = await res.json();

            if(!res.ok){
                setError(data.message || 'Failed to update workout');
                return false;
            }

            //replace updated item
            setWorkouts((prev) => prev.map((item) => item._id === id ? data : item));
            setEditingWorkout(null);
            return true;
        } catch{
            setError('Server error');
            return false;
        }
    };

    const deleteWorkout = async (id) => {
        setError('');

        try{
            const res = await fetch(`/api/workouts/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            });
            const data = await res.json();

            if(!res.ok){
                setError(data.message || 'Failed to delete workout');
                return;
            }

            setWorkouts((prev) => prev.filter((item) => item._id !== id));
            
            //exit edit mode if the deleted workout was open
            if(editingWorkout && editingWorkout._id === id){
                setEditingWorkout(null);
            }
        } catch{
            setError('Server error');
        }
    };

    const startEdit = (workout) => {
        setEditingWorkout(workout);
        window.scrollTo({ top: 0, behavior: 'smooth'});
    };

    //collapse multiple spaces to match the search
    const normalizeText = (text) => text.trim().replace(/\s+/g, ' ').toLowerCase();

    //filter workouts
    const filteredWorkouts = workouts.filter((item) => {
        const matchesGroup = selectedGroup === 'All' || item.muscleGroup === selectedGroup;
        const matchesSearch = normalizeText(item.exercise).includes(normalizeText(searchQuery));
        return matchesGroup && matchesSearch;
    });

    if(!user) return null;

    return (
        <section>
            <h1>Workout Log</h1>

            <WorkoutStats workouts={filteredWorkouts} />

            {error && <p className="error">{error}</p>}

            <WorkoutForm
                key={editingWorkout ? editingWorkout._id : 'new'}
                onAdd={addWorkout}
                onUpdate={updateWorkout}
                editingWorkout={editingWorkout}
                onCancelEdit={() => setEditingWorkout(null)}
            />

            <div className="filters">
                <input
                    type="text"
                    value={searchQuery}
                    placeholder="Search exercise..."
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <select
                    value={selectedGroup}
                    onChange={(e) => setSelectedGroup(e.target.value)}
                >
                    {FILTER_GROUPS.map((group) => (
                        <option key={group} value={group}>
                            {group === 'All' ? 'All muscle groups' : group}
                        </option>
                    ))}
                </select>
            </div>

            <div className="workouts">
                {isLoading ? (
                    <p>Loading workouts...</p>
                ) : filteredWorkouts.length > 0 ? (
                    filteredWorkouts.map((workout) => (
                        <WorkoutItem
                            key={workout._id}
                            workout={workout}
                            onEdit={startEdit}
                            onDelete={deleteWorkout}
                        />
                    ))
                ) : workouts.length > 0 ? (
                    <p>No workouts match your filter.</p>
                ) : (
                    <p>No workouts logged yet.</p>
                )}
            </div>
        </section>
    );
}

export default Dashboard;