import React, { useEffect, useState } from 'react';
import { getBookings, deleteBooking, updateBooking } from '../../services/bookingService';

const BookingList = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});

    useEffect(() => { fetchBookings(); }, []);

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

    const handleCancel = async (bookingId) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        try {
            await deleteBooking(bookingId);
            setBookings(bookings.filter((b) => b._id !== bookingId));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to cancel booking');
        }
    };

    const handleEdit = (booking) => {
        setEditingId(booking._id);
        setEditForm({
            checkInDate: booking.checkInDate?.split('T')[0],
            checkOutDate: booking.checkOutDate?.split('T')[0],
            numberOfGuests: booking.numberOfGuests,
        });
    };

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

    if (loading) return (
        <div className="text-center py-5">
            <div className="spinner-border" style={{ color: '#e94560' }}></div>
            <p className="mt-2 text-muted">Loading bookings...</p>
        </div>
    );

    if (error) return <div className="alert alert-danger">{error}</div>;

    if (bookings.length === 0) return (
        <div className="text-center py-5">
            <span style={{ fontSize: '4rem' }}>📭</span>
            <h4 className="mt-3 text-muted">No bookings found</h4>
            <p className="text-muted">Book a room from the Home page</p>
        </div>
    );

    return (
        <div>
            <h2 className="fw-bold mb-4">📅 Your Bookings</h2>
            <div className="row g-4">
                {bookings.map((booking) => (
                    <div className="col-md-6" key={booking._id}>
                        <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                            {/* Card Header */}
                            <div style={{ background: 'linear-gradient(135deg, #1a1a2e, #0f3460)', padding: '1rem 1.5rem' }}>
                                <h6 className="mb-0" style={{ color: '#fff', fontWeight: '700' }}>
                                    🏢 {booking.room?.name || 'Room'}
                                </h6>
                            </div>

                            <div className="card-body p-4">
                                {editingId === booking._id ? (
                                    // Edit Mode
                                    <div>
                                        <div className="mb-3">
                                            <label className="form-label fw-semibold">Check-In</label>
                                            <input type="date" className="form-control" value={editForm.checkInDate}
                                                onChange={(e) => setEditForm({ ...editForm, checkInDate: e.target.value })}
                                                style={{ borderRadius: '10px' }} />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label fw-semibold">Check-Out</label>
                                            <input type="date" className="form-control" value={editForm.checkOutDate}
                                                onChange={(e) => setEditForm({ ...editForm, checkOutDate: e.target.value })}
                                                style={{ borderRadius: '10px' }} />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label fw-semibold">Guests</label>
                                            <input type="number" className="form-control" min="1" value={editForm.numberOfGuests}
                                                onChange={(e) => setEditForm({ ...editForm, numberOfGuests: e.target.value })}
                                                style={{ borderRadius: '10px' }} />
                                        </div>
                                        <div className="d-flex gap-2">
                                            <button onClick={() => handleUpdate(booking._id)} className="btn btn-sm flex-fill"
                                                style={{ background: '#1e8449', color: '#fff', borderRadius: '20px' }}>
                                                ✅ Save
                                            </button>
                                            <button onClick={() => setEditingId(null)} className="btn btn-sm flex-fill btn-outline-secondary"
                                                style={{ borderRadius: '20px' }}>
                                                ✖ Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    // View Mode
                                    <div>
                                        <div className="d-flex flex-wrap gap-2 mb-3">
                                            <span className="badge" style={{ background: '#eafaf1', color: '#1e8449', padding: '0.5rem 0.8rem', borderRadius: '20px' }}>
                                                📅 In: {new Date(booking.checkInDate).toLocaleDateString()}
                                            </span>
                                            <span className="badge" style={{ background: '#fef0f0', color: '#e74c3c', padding: '0.5rem 0.8rem', borderRadius: '20px' }}>
                                                📅 Out: {new Date(booking.checkOutDate).toLocaleDateString()}
                                            </span>
                                            <span className="badge" style={{ background: '#e8f4fd', color: '#0f3460', padding: '0.5rem 0.8rem', borderRadius: '20px' }}>
                                                👥 {booking.numberOfGuests} Guests
                                            </span>
                                            <span className="badge" style={{ background: '#fef9e7', color: '#d35400', padding: '0.5rem 0.8rem', borderRadius: '20px' }}>
                                                {booking.status || 'confirmed'}
                                            </span>
                                        </div>
                                        <div className="d-flex gap-2">
                                            <button onClick={() => handleEdit(booking)} className="btn btn-sm flex-fill"
                                                style={{ background: '#0f3460', color: '#fff', borderRadius: '20px' }}>
                                                ✏️ Edit
                                            </button>
                                            <button onClick={() => handleCancel(booking._id)} className="btn btn-sm flex-fill"
                                                style={{ background: '#e94560', color: '#fff', borderRadius: '20px' }}>
                                                ❌ Cancel
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BookingList;