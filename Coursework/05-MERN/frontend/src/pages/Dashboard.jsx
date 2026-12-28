import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GoalForm from '../components/GoalForm';
import GoalItem from '../components/GoalItem';

function Dashboard({ user }){
    const navigate = useNavigate();

    const [goals, setGoals] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');



    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        //GET /api/goals
        const fetchGoals = async () => {
            try{
                setIsLoading(true);
                const res = await fetch('/api/goals', {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                });

                const data = await res.json();

                if(!res.ok){
                    setError(data.message || 'Failed to load goals');
                    return;
                }

                setGoals(data);
            } catch{
                setError('Server error');
            } finally {
                setIsLoading(false);
            }
        };

        fetchGoals();
    }, [user, navigate]);

    //POST /api/goals
    const addGoal = async (text) => {
        setError('');
        try {
            const res = await fetch('/api/goals', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
                body: JSON.stringify({ text }),
            });
            const data = await res.json();

            if(!res.ok) {
                setError(data.message || 'Failed to add goal');
                return false;
            }

            setGoals((prevGoals) => [...prevGoals, data]);
            return true;
        } catch {
            setError('Server error');
            return false;
        }
    };

    //DELETE /api/goals/:id
    const deleteGoal = async (id) => {
        setError('');
        try{
            const res = await fetch(`/api/goals/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.message || 'Failed to delete goal');
                return;
            }

            setGoals((prevGoals) => prevGoals.filter((goal) => goal._id !== id));
        } catch{
            setError('Server error');
        }
    };

    if(!user) return null;

    return (
        <section>
            <h1>Welcome {user.name}</h1>
            <p>Goals Dashboard</p>

            {error && <p className="error">{error}</p>}

            <GoalForm onAdd={addGoal} />

            <div className="goals">
                {isLoading ? (
                    <p>Loading...</p>
                ) : goals.length > 0 ? (
                    goals.map((goal) => (
                        <GoalItem key={goal._id} goal={goal} onDelete={deleteGoal} />
                    ))
                ) : (
                    <p>You have not set any goals</p>
                )}
            </div>
        </section>
    );
}

export default Dashboard;