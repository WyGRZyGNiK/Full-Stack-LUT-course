import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ user, setUser }) {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { email, password } = formData;

    useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    const onChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try{
            const res = await fetch('/api/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.message || 'Login failed');
                return;
            }

            // store user info and JWT so login survives page refresh
            localStorage.setItem('user', JSON.stringify(data));
            setUser(data);
            navigate('/');
        } catch {
            setError('Server error');
        }
    };

    return (
        <section>
            <h1>Login</h1>
            {error && <p className="error">{error}</p>}
            <form onSubmit={onSubmit}>
                <input
                    type="email"
                    name="email"
                    value={email}
                    placeholder="Email"
                    onChange={onChange}
                    required
                />
                <input
                    type="password"
                    name="password"
                    value={password}
                    placeholder="Password"
                    onChange={onChange}
                    required
                />
                <button type="submit">Login</button>
            </form>
        </section>
    );
}

export default Login;