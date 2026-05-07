import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { getBookings } from '../services/bookingService';


const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState({ total: 0, confirmed: 0, recent: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getBookings();
                setStats({
                    total: data.length,
                    confirmed: data.filter((b) => b.status === 'confirmed' || !b.status).length,
                    recent: data.slice(0, 3),
                });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            {/* Welcome Header */}
            <div style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', padding: '1.5rem 0', color: '#fff' }}>
                <div className="container">
                    <h1 style={{ fontWeight: '800', fontSize: '1.8rem', marginBottom: '0.2rem' }}>
                        👋 Welcome, <span style={{ color: '#e94560' }}>{user?.user?.username || user?.username}</span>
                    </h1>
                    <p style={{ color: '#ccc', margin: 0, fontSize: '0.9rem' }}>Here's your booking overview</p>
                </div>
            </div>

            <div className="container py-5">

                {/* Stats Cards */}
                <div className="row g-4 mb-5">
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm text-center p-4" style={{ borderRadius: '15px' }}>
                            <span style={{ fontSize: '2.5rem' }}>📅</span>
                            <h2 style={{ color: '#e94560', fontWeight: '800' }}>{stats.total}</h2>
                            <p className="text-muted mb-0">Total Bookings</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm text-center p-4" style={{ borderRadius: '15px' }}>
                            <span style={{ fontSize: '2.5rem' }}>✅</span>
                            <h2 style={{ color: '#1e8449', fontWeight: '800' }}>{stats.confirmed}</h2>
                            <p className="text-muted mb-0">Confirmed Bookings</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm text-center p-4" style={{ borderRadius: '15px' }}>
                            <span style={{ fontSize: '2.5rem' }}>🏢</span>
                            <h2 style={{ color: '#0f3460', fontWeight: '800' }}>{stats.total - stats.confirmed}</h2>
                            <p className="text-muted mb-0">Pending Bookings</p>
                        </div>
                    </div>
                </div>

                {/* Recent Bookings - Preview Only */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h4 className="fw-bold mb-0">🕐 Recent Bookings</h4>
                    <button
                        onClick={() => navigate('/bookings')}
                        className="btn btn-sm"
                        style={{ background: '#e94560', color: '#fff', borderRadius: '20px', padding: '0.4rem 1.2rem' }}
                    >
                        View All →
                    </button>
                </div>

                {loading ? (
                    <div className="text-center py-3">
                        <div className="spinner-border" style={{ color: '#e94560' }}></div>
                    </div>
                ) : stats.recent.length === 0 ? (
                    <div className="text-center py-4">
                        <span style={{ fontSize: '3rem' }}>📭</span>
                        <p className="text-muted mt-2">No bookings yet. <a href="/rooms" style={{ color: '#e94560' }}>Book a room!</a></p>
                    </div>
                ) : (
                    <div className="row g-3">
                        {stats.recent.map((booking) => (
                            <div className="col-md-4" key={booking._id}>
                                <div className="card border-0 shadow-sm" style={{ borderRadius: '12px', overflow: 'hidden' }}>
                                    <div style={{ background: 'linear-gradient(135deg, #1a1a2e, #0f3460)', padding: '0.8rem 1rem' }}>
                                        <h6 className="mb-0" style={{ color: '#fff' }}>🏢 {booking.room?.name || 'Room'}</h6>
                                    </div>
                                    <div className="card-body p-3">
                                        <p className="mb-1 small text-muted">📅 In: {new Date(booking.checkInDate).toLocaleDateString()}</p>
                                        <p className="mb-1 small text-muted">📅 Out: {new Date(booking.checkOutDate).toLocaleDateString()}</p>
                                        <p className="mb-0 small text-muted">👥 {booking.numberOfGuests} Guests</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Quick Actions */}
                <div className="mt-5">
                    <h4 className="fw-bold mb-3">⚡ Quick Actions</h4>
                    <div className="d-flex gap-3 flex-wrap">
                        <button onClick={() => navigate('/rooms')} className="btn"
                            style={{ background: 'linear-gradient(135deg, #e94560, #c0392b)', color: '#fff', borderRadius: '25px', padding: '0.6rem 1.5rem', fontWeight: '600' }}>
                            ➕ Book a Room
                        </button>
                        <button onClick={() => navigate('/bookings')} className="btn btn-outline-secondary"
                            style={{ borderRadius: '25px', padding: '0.6rem 1.5rem', fontWeight: '600' }}>
                            📋 Manage Bookings
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;