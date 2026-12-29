import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Register({ user, setUser }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password2: '',
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { name, email, password, password2 } = formData;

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

        if (password !== password2) {
            setError('Passwords do not match');
            return;
        }

        try{
            const res = await fetch('/api/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.message || 'Registration failed');
                return;
            }

            localStorage.setItem('user', JSON.stringify(data));
            setUser(data);
            navigate('/');
        } catch {
            setError('Server error');
        }
    };

    return (
        <section>
            <h1>Create Account</h1>
            {error && <p className="error">{error}</p>}
            <form onSubmit={onSubmit}>
                <input
                    type="text"
                    name="name"
                    value={name}
                    placeholder="Name"
                    onChange={onChange}
                    required
                />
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
                <input
                    type="password"
                    name="password2"
                    value={password2}
                    placeholder="Confirm password"
                    onChange={onChange}
                    required
                />
                <button type="submit">Register</button>
            </form>
        </section>
    );
}

export default Register;