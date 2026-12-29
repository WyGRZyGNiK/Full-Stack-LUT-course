import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard({ user }) {
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    if(!user) return null;

    return (
        <section>
            <h1>Welcome, {user.name}</h1>
            <p>Your workout log will appear here.</p>
        </section>
    );
}

export default Dashboard;