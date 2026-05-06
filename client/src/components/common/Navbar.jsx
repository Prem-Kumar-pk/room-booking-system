import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', padding: '0.8rem 1rem' }}>
            <div className="container">
                {/* Brand */}
                <Link className="navbar-brand d-flex align-items-center gap-2" to="/" style={{ color: '#e94560', fontWeight: '800', fontSize: '1.5rem', textDecoration: 'none' }}>
                    🏨 <span style={{ color: '#fff' }}>Room</span><span style={{ color: '#e94560' }}>Booking</span>
                </Link>

                {/* Toggle */}
                <button
                    className="navbar-toggler border-0"
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ color: '#fff' }}
                >
                    <span style={{ color: '#fff', fontSize: '1.5rem' }}>☰</span>
                </button>

                {/* Links */}
                <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-2">
                        <li className="nav-item">
                            <Link className="nav-link" to="/" style={{ color: '#ccc', fontWeight: '500' }}>🏠 Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/rooms" style={{ color: '#ccc', fontWeight: '500' }}>🛏️ Rooms</Link>
                        </li>
                        {user ? (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/dashboard" style={{ color: '#ccc', fontWeight: '500' }}>📊 Dashboard</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/bookings" style={{ color: '#ccc', fontWeight: '500' }}>📅 Bookings</Link>
                                </li>
                                <li className="nav-item">
                                    <span className="nav-link" style={{ color: '#aaa', fontSize: '0.85rem' }}>
                                        👤 {user?.user?.username || user?.username}
                                    </span>
                                </li>
                                <li className="nav-item">
                                    <button
                                        onClick={handleLogout}
                                        className="btn btn-sm"
                                        style={{ background: '#e94560', color: '#fff', border: 'none', borderRadius: '20px', padding: '0.4rem 1rem' }}
                                    >
                                        Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <Link to="/login" className="btn btn-sm btn-outline-light" style={{ borderRadius: '20px', padding: '0.4rem 1rem' }}>Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/register" className="btn btn-sm" style={{ background: '#e94560', color: '#fff', border: 'none', borderRadius: '20px', padding: '0.4rem 1rem' }}>Register</Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;