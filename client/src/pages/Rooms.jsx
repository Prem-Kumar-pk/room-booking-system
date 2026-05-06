import React, { useEffect, useState } from 'react';
import RoomList from '../components/rooms/RoomList';

const Rooms = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                // Fetch rooms from the API
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchRooms();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h1>Available Rooms</h1>
            <RoomList />
        </div>
    );
};

export default Rooms;