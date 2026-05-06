import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authService from '../services/authService';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await authService.register(formData);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ background: '#f0f2f5', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <div className="card border-0 shadow" style={{ borderRadius: '20px', overflow: 'hidden' }}>
                            <div style={{ background: 'linear-gradient(135deg, #1a1a2e, #0f3460)', padding: '2.5rem', textAlign: 'center' }}>
                                <span style={{ fontSize: '3rem' }}>📝</span>
                                <h2 className="mt-2 mb-0" style={{ color: '#fff', fontWeight: '800' }}>Create Account</h2>
                                <p style={{ color: '#ccc', marginTop: '0.5rem' }}>Join us today</p>
                            </div>
                            <div className="card-body p-4">
                                {error && <div className="alert alert-danger" style={{ borderRadius: '10px' }}>{error}</div>}
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Username</label>
                                        <input type="text" className="form-control" name="username"
                                            value={formData.username} onChange={handleChange}
                                            placeholder="Choose a username" required
                                            style={{ borderRadius: '10px', padding: '0.7rem' }} />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Email</label>
                                        <input type="email" className="form-control" name="email"
                                            value={formData.email} onChange={handleChange}
                                            placeholder="Enter your email" required
                                            style={{ borderRadius: '10px', padding: '0.7rem' }} />
                                    </div>
                                    <div className="mb-4">
                                        <label className="form-label fw-semibold">Password</label>
                                        <input type="password" className="form-control" name="password"
                                            value={formData.password} onChange={handleChange}
                                            placeholder="Min 6 characters" minLength={6} required
                                            style={{ borderRadius: '10px', padding: '0.7rem' }} />
                                    </div>
                                    <button type="submit" className="btn w-100" disabled={loading}
                                        style={{ background: 'linear-gradient(135deg, #e94560, #c0392b)', color: '#fff', border: 'none', borderRadius: '25px', padding: '0.8rem', fontWeight: '700', fontSize: '1rem' }}>
                                        {loading ? '⏳ Registering...' : '📝 Register'}
                                    </button>
                                </form>
                                <p className="text-center mt-3 mb-0">
                                    Already have an account? <Link to="/login" style={{ color: '#e94560', fontWeight: '600' }}>Login</Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;