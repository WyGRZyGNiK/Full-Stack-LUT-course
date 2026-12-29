import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import WorkoutStats from '../components/WorkoutStats';
import WorkoutForm from '../components/WorkoutForm';
import WorkoutItem from '../components/WorkoutItem';

function Dashboard({ user }) {
    const navigate = useNavigate();

    const [workouts, setWorkouts] = useState([]);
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
        } catch{
            setError('Server error');
        }
    };

    if(!user) return null;

    return (
        <section>
            <h1>Workout Log</h1>

            <WorkoutStats workouts={workouts} />

            {error && <p className="error">{error}</p>}

            <WorkoutForm onAdd={addWorkout} />

            <div className="workouts">
                {isLoading ? (
                    <p>Loading workouts...</p>
                ) : workouts.length > 0 ? (
                    workouts.map((workout) => (
                        <WorkoutItem
                            key={workout._id}
                            workout={workout}
                            onDelete={deleteWorkout}
                        />
                    ))
                ) : (
                    <p>No workouts logged yet.</p>
                )}
            </div>
        </section>
    );
}

export default Dashboard;