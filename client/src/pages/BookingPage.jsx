import React from 'react';
import { useParams } from 'react-router-dom';
import BookingForm from '../components/bookings/BookingForm';
import BookingList from '../components/bookings/BookingList';

const BookingPage = () => {
    const { roomId } = useParams();

    return (
        <div>
            {/* Header */}
            <div style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', padding: '1.5rem 0', color: '#fff' }}>
                <div className="container">
                    <h1 style={{ fontWeight: '800', fontSize: '1.8rem', marginBottom: '0.2rem' }}>
                        {roomId ? '📅 Book a Room' : '📋 Manage Bookings'}
                    </h1>
                    <p style={{ color: '#ccc', margin: 0, fontSize: '0.9rem' }}>
                        {roomId ? 'Fill in the details to confirm your booking' : 'View, edit or cancel your bookings'}
                    </p>
                </div>
            </div>

            <div className="container py-5">
                {roomId ? (
                    <BookingForm />
                ) : (
                    <BookingList />
                )}
            </div>
        </div>
    );
};

export default BookingPage;