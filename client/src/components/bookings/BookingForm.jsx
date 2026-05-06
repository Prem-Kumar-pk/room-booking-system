import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createBooking } from '../../services/bookingService';
import { useAuth } from '../../hooks/useAuth';

const BookingForm = () => {
    const { roomId } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        checkInDate: '',
        checkOutDate: '',
        numberOfGuests: 1,
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!user) { navigate('/login'); return; }

        if (new Date(formData.checkInDate) >= new Date(formData.checkOutDate)) {
            setError('Check-out date must be after check-in date');
            return;
        }

        setLoading(true);
        try {
            await createBooking({
                room: roomId,
                checkInDate: formData.checkInDate,
                checkOutDate: formData.checkOutDate,
                numberOfGuests: Number(formData.numberOfGuests),
            });
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create booking');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Book a Room</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Check-In Date:</label>
                    <input
                        type="date"
                        name="checkInDate"
                        value={formData.checkInDate}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        required
                    />
                </div>
                <div>
                    <label>Check-Out Date:</label>
                    <input
                        type="date"
                        name="checkOutDate"
                        value={formData.checkOutDate}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        required
                    />
                </div>
                <div>
                    <label>Number of Guests:</label>
                    <input
                        type="number"
                        name="numberOfGuests"
                        value={formData.numberOfGuests}
                        onChange={handleChange}
                        min="1"
                        required
                    />
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? 'Booking...' : 'Book Now'}
                </button>
            </form>
        </div>
    );
};

export default BookingForm;