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

    if (loading) return (
        <div className="text-center py-5">
            <div className="spinner-border" style={{ color: '#e94560' }} role="status"></div>
            <p className="mt-2 text-muted">Loading rooms...</p>
        </div>
    );

    if (error) return (
        <div className="alert alert-danger text-center">{error}</div>
    );

    if (rooms.length === 0) return (
        <div className="alert alert-info text-center">No rooms available.</div>
    );

    return (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {rooms.map((room) => (
                <div className="col" key={room._id}>
                    <RoomCard room={room} />
                </div>
            ))}
        </div>
    );
};

export default RoomList;