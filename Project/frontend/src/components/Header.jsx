import { Link, useNavigate } from 'react-router-dom';

function Header({ user, setUser }) {
    const navigate = useNavigate();

    const onLogout = () => {
        // clear saved token and reset app state
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    return (
        <header>
            <Link to="/">WorkoutLog</Link>
            <nav>
                {user ? (
                    <>
                        <span>{user.name}</span>
                        <button onClick={onLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </nav>
        </header>
    );
}

export default Header;