import React from 'react';
import RoomList from '../components/rooms/RoomList';

const Rooms = () => {
    return (
        <div>
            <div style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', padding: '3rem 0', color: '#fff' }}>
                <div className="container">
                    <h1 style={{ fontWeight: '800' }}>🛏️ Available Rooms</h1>
                    <p style={{ color: '#ccc' }}>Choose from our selection of rooms</p>
                </div>
            </div>
            <div className="container py-5">
                <RoomList />
            </div>
        </div>
    );
};

export default Rooms;