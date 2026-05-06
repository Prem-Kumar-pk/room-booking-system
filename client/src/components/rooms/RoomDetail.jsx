import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import roomService from '../../services/roomService';

const RoomDetail = () => {
    const { id } = useParams();
    const [room, setRoom] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRoomDetail = async () => {
            try {
                const fetchedRoom = await roomService.getRoomById(id);
                setRoom(fetchedRoom);
            } catch (err) {
                setError('Failed to fetch room details');
            } finally {
                setLoading(false);
            }
        };

        fetchRoomDetail();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div>
            <h1>{room.name}</h1>
            <p>{room.description}</p>
            <p>Price: ${room.price}</p>
            <p>Capacity: {room.capacity} people</p>
            <img src={room.imageUrl} alt={room.name} />
        </div>
    );
};

export default RoomDetail;