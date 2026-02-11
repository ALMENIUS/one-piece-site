import { NavLink, Outlet } from 'react-router-dom'
import './App.css'
import { useTheme } from './Theme.jsx';
import { useAuth } from './AuthContext.jsx';
import { useNavigate } from "react-router-dom";

function Layout() {
    const { theme, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const navLinkStyles = ({ isActive }) => ({
        borderBottom: isActive ? "2px solid #007bff" : "none",
        color: isActive ? '#007bff' : theme === "light" ? '#333' : '#a09494',
        textDecoration: isActive ? 'none' : 'underline',
        fontWeight: isActive ? 'bold' : 'normal',
        padding: '5px 10px'
    });

    return (
        <>

            <nav>
                <button className='theme-toggle' onClick={toggleTheme}>
                    {theme === "light" ? "🌙 Dark" : "☀️ Light"}
                </button>
            </nav>

            <nav style={{ marginBottom: '20px' }}>
                <NavLink to="/" style={navLinkStyles}>Home</NavLink> |{" "}
                <NavLink to="/about" style={navLinkStyles}>About</NavLink> |{" "}
                <NavLink to="/contact" style={navLinkStyles}>Contact</NavLink>
            </nav>

            <main className='container'>
                <Outlet />


            </main>

            <footer style={{ marginTop: '40px' }}>
                <div>
                    {user ? (
                        <button className="button button-primary" onClick={handleLogout}>Logout</button>
                    ) : (
                        <>

                        </>
                    )}
                </div>
                © 2026 React App
            </footer>
        </>
    );
}

export default Layout;
