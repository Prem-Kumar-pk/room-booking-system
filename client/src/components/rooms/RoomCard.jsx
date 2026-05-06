import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const RoomCard = ({ room }) => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleBookNow = () => {
        if (!user) { navigate('/login'); return; }
        navigate(`/bookings/new/${room._id}`);
    };

    return (
        <div className="card h-100 shadow-sm border-0" style={{ borderRadius: '15px', overflow: 'hidden', transition: 'transform 0.2s', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
        >
            {/* Card Header */}
            <div style={{ background: 'linear-gradient(135deg, #1a1a2e, #0f3460)', padding: '1.5rem', textAlign: 'center' }}>
                <span style={{ fontSize: '3rem' }}>🏢</span>
                <h5 className="mt-2 mb-0" style={{ color: '#fff', fontWeight: '700' }}>{room.name}</h5>
            </div>

            <div className="card-body d-flex flex-column p-4">
                <p className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>{room.description}</p>

                <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge" style={{ background: '#e8f4fd', color: '#0f3460', padding: '0.5rem 0.8rem', borderRadius: '20px' }}>
                        👥 Capacity: {room.capacity}
                    </span>
                    <span className="badge" style={{ background: '#fef9e7', color: '#d35400', padding: '0.5rem 0.8rem', borderRadius: '20px' }}>
                        💰 ${room.price}/night
                    </span>
                    <span className="badge" style={{ background: room.isAvailable ? '#eafaf1' : '#fef0f0', color: room.isAvailable ? '#1e8449' : '#e74c3c', padding: '0.5rem 0.8rem', borderRadius: '20px' }}>
                        {room.isAvailable ? '✅ Available' : '❌ Unavailable'}
                    </span>
                </div>

                <button
                    onClick={handleBookNow}
                    disabled={!room.isAvailable}
                    className="btn mt-auto w-100"
                    style={{
                        background: room.isAvailable ? 'linear-gradient(135deg, #e94560, #c0392b)' : '#ccc',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '25px',
                        padding: '0.6rem',
                        fontWeight: '600',
                        cursor: room.isAvailable ? 'pointer' : 'not-allowed'
                    }}
                >
                    {room.isAvailable ? '📅 Book Now' : 'Unavailable'}
                </button>
            </div>
        </div>
    );
};

export default RoomCard;