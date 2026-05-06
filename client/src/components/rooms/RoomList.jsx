import React, { useEffect, useState } from 'react';
import { getRooms } from '../../services/roomService';
import RoomCard from './RoomCard';

const RoomList = () => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const data = await getRooms();
                setRooms(data);
            } catch (err) {
                setError(err.response?.data?.message || err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchRooms();
    }, []);

    if (loading) return <div>Loading rooms...</div>;
    if (error) return <div>Unable to load rooms: {error}</div>;
    if (rooms.length === 0) return <div>No rooms available.</div>;

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
            {rooms.map((room) => (
                <RoomCard key={room._id} room={room} />
            ))}
        </div>
    );
};

export default RoomList;