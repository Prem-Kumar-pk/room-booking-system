import React from 'react';
import RoomList from '../components/rooms/RoomList';

const Home = () => {
    return (
        <div>
            <h1>Welcome to the Room Booking System</h1>
            <p>Find and book your perfect room!</p>
            <RoomList />
        </div>
    );
};

export default Home;