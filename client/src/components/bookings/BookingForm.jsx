import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createBooking } from '../../services/bookingService';
import { useAuth } from '../../hooks/useAuth';

const BookingForm = () => {
    const { roomId } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ checkInDate: '', checkOutDate: '', numberOfGuests: 1 });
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
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card border-0 shadow" style={{ borderRadius: '20px', overflow: 'hidden' }}>
                        {/* Header */}
                        <div style={{ background: 'linear-gradient(135deg, #1a1a2e, #0f3460)', padding: '2rem', textAlign: 'center' }}>
                            <span style={{ fontSize: '3rem' }}>📅</span>
                            <h2 className="mt-2 mb-0" style={{ color: '#fff', fontWeight: '800' }}>Book a Room</h2>
                        </div>

                        <div className="card-body p-4">
                            {error && (
                                <div className="alert alert-danger" style={{ borderRadius: '10px' }}>{error}</div>
                            )}
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Check-In Date</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        name="checkInDate"
                                        value={formData.checkInDate}
                                        onChange={handleChange}
                                        min={new Date().toISOString().split('T')[0]}
                                        required
                                        style={{ borderRadius: '10px', padding: '0.7rem' }}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">Check-Out Date</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        name="checkOutDate"
                                        value={formData.checkOutDate}
                                        onChange={handleChange}
                                        min={new Date().toISOString().split('T')[0]}
                                        required
                                        style={{ borderRadius: '10px', padding: '0.7rem' }}
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label fw-semibold">Number of Guests</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="numberOfGuests"
                                        value={formData.numberOfGuests}
                                        onChange={handleChange}
                                        min="1"
                                        required
                                        style={{ borderRadius: '10px', padding: '0.7rem' }}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="btn w-100"
                                    disabled={loading}
                                    style={{ background: 'linear-gradient(135deg, #e94560, #c0392b)', color: '#fff', border: 'none', borderRadius: '25px', padding: '0.8rem', fontWeight: '700', fontSize: '1rem' }}
                                >
                                    {loading ? '⏳ Booking...' : '📅 Confirm Booking'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingForm;