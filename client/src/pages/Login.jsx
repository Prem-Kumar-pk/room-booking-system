import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login({ email, password });
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid email or password');
        }
    };

    return (
        <div style={{ background: '#f0f2f5', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <div className="card border-0 shadow" style={{ borderRadius: '20px', overflow: 'hidden' }}>
                            <div style={{ background: 'linear-gradient(135deg, #1a1a2e, #0f3460)', padding: '2.5rem', textAlign: 'center' }}>
                                <span style={{ fontSize: '3rem' }}>🔐</span>
                                <h2 className="mt-2 mb-0" style={{ color: '#fff', fontWeight: '800' }}>Welcome Back</h2>
                                <p style={{ color: '#ccc', marginTop: '0.5rem' }}>Login to your account</p>
                            </div>
                            <div className="card-body p-4">
                                {error && <div className="alert alert-danger" style={{ borderRadius: '10px' }}>{error}</div>}
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Email</label>
                                        <input type="email" className="form-control" value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your email" required
                                            style={{ borderRadius: '10px', padding: '0.7rem' }} />
                                    </div>
                                    <div className="mb-4">
                                        <label className="form-label fw-semibold">Password</label>
                                        <input type="password" className="form-control" value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Enter your password" required
                                            style={{ borderRadius: '10px', padding: '0.7rem' }} />
                                    </div>
                                    <button type="submit" className="btn w-100"
                                        style={{ background: 'linear-gradient(135deg, #e94560, #c0392b)', color: '#fff', border: 'none', borderRadius: '25px', padding: '0.8rem', fontWeight: '700', fontSize: '1rem' }}>
                                        🔐 Login
                                    </button>
                                </form>
                                <p className="text-center mt-3 mb-0">
                                    Don't have an account? <Link to="/register" style={{ color: '#e94560', fontWeight: '600' }}>Register</Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;