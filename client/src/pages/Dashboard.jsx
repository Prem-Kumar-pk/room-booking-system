import React from 'react';
import BookingList from '../components/bookings/BookingList';
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
    const { user } = useAuth();

    return (
        <div>
            <h1>Welcome, {user?.user?.username || user?.username}</h1>
            <BookingList />
        </div>
    );
};

export default Dashboard;