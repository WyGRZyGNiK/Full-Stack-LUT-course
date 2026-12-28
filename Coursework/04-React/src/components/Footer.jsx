import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer>
            <p>Copyright &copy; 2026</p>
            <Link to='/about'>About</Link>
        </footer>
    );
};

export default Footer;