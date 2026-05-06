import React, { useEffect, useState } from 'react';
import { getBookings, deleteBooking, updateBooking } from '../../services/bookingService';

const BookingList = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const data = await getBookings();
            setBookings(data);
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setLoading(false);
        }
    };

    // Cancel booking
    const handleCancel = async (bookingId) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        try {
            await deleteBooking(bookingId);
            setBookings(bookings.filter((b) => b._id !== bookingId));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to cancel booking');
        }
    };

    // Start editing
    const handleEdit = (booking) => {
        setEditingId(booking._id);
        setEditForm({
            checkInDate: booking.checkInDate?.split('T')[0],
            checkOutDate: booking.checkOutDate?.split('T')[0],
            numberOfGuests: booking.numberOfGuests,
        });
    };

    // Save update
    const handleUpdate = async (bookingId) => {
        if (new Date(editForm.checkInDate) >= new Date(editForm.checkOutDate)) {
            alert('Check-out date must be after check-in date');
            return;
        }
        try {
            const updated = await updateBooking(bookingId, editForm);
            setBookings(bookings.map((b) => (b._id === bookingId ? updated : b)));
            setEditingId(null);
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update booking');
        }
    };

    if (loading) return <div>Loading bookings...</div>;
    if (error) return <div>Error: {error}</div>;
    if (bookings.length === 0) return <div>No bookings found.</div>;

    return (
        <div>
            <h2>Your Bookings</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {bookings.map((booking) => (
                    <li key={booking._id} style={{ border: '1px solid #ccc', marginBottom: '1rem', padding: '1rem' }}>
                        {editingId === booking._id ? (
                            // Edit mode
                            <div>
                                <p><strong>Room:</strong> {booking.room?.name || booking.room}</p>
                                <div>
                                    <label>Check-In: </label>
                                    <input
                                        type="date"
                                        value={editForm.checkInDate}
                                        onChange={(e) => setEditForm({ ...editForm, checkInDate: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label>Check-Out: </label>
                                    <input
                                        type="date"
                                        value={editForm.checkOutDate}
                                        onChange={(e) => setEditForm({ ...editForm, checkOutDate: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label>Guests: </label>
                                    <input
                                        type="number"
                                        min="1"
                                        value={editForm.numberOfGuests}
                                        onChange={(e) => setEditForm({ ...editForm, numberOfGuests: e.target.value })}
                                    />
                                </div>
                                <button onClick={() => handleUpdate(booking._id)} style={{ marginRight: '0.5rem' }}>
                                    Save
                                </button>
                                <button onClick={() => setEditingId(null)}>Cancel</button>
                            </div>
                        ) : (
                            // View mode
                            <div>
                                <p><strong>Room:</strong> {booking.room?.name || booking.room}</p>
                                <p><strong>Check-In:</strong> {new Date(booking.checkInDate).toLocaleDateString()}</p>
                                <p><strong>Check-Out:</strong> {new Date(booking.checkOutDate).toLocaleDateString()}</p>
                                <p><strong>Guests:</strong> {booking.numberOfGuests}</p>
                                <p><strong>Status:</strong> {booking.status || 'confirmed'}</p>
                                <button onClick={() => handleEdit(booking)} style={{ marginRight: '0.5rem' }}>
                                    ✏️ Edit
                                </button>
                                <button onClick={() => handleCancel(booking._id)} style={{ color: 'red' }}>
                                    ❌ Cancel
                                </button>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default BookingList;