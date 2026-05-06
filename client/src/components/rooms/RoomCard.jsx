import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const RoomCard = ({ room }) => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleBookNow = () => {
        if (!user) {
            navigate('/login');
            return;
        }
        navigate(`/bookings/new/${room._id}`);
    };

    return (
        <div className="room-card" style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem', borderRadius: '8px' }}>
            <h3>{room.name}</h3>
            <p>{room.description}</p>
            <p><strong>Capacity:</strong> {room.capacity}</p>
            <p><strong>Price:</strong> ${room.price}/night</p>
            <p><strong>Status:</strong> {room.isAvailable ? '✅ Available' : '❌ Not Available'}</p>
            <button
                onClick={handleBookNow}
                disabled={!room.isAvailable}
                style={{ cursor: room.isAvailable ? 'pointer' : 'not-allowed' }}
            >
                {room.isAvailable ? 'Book Now' : 'Unavailable'}
            </button>
        </div>
    );
};

export default RoomCard;