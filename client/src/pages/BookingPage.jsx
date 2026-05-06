import React from 'react';
import { useParams } from 'react-router-dom';
import BookingForm from '../components/bookings/BookingForm';
import BookingList from '../components/bookings/BookingList';

const BookingPage = () => {
    const { roomId } = useParams();

    return (
        <div>
            {roomId ? (
                <BookingForm />
            ) : (
                <BookingList />
            )}
        </div>
    );
};

export default BookingPage;