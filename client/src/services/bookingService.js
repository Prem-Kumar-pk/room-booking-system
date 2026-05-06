import api from './api';

export const createBooking = async (bookingData) => {
    const response = await api.post('/bookings', bookingData);
    return response.data;
};

export const getBookings = async () => {
    const response = await api.get('/bookings');
    return response.data;
};

export const getBookingById = async (bookingId) => {
    const response = await api.get(`/bookings/${bookingId}`);
    return response.data;
};

export const updateBooking = async (bookingId, bookingData) => {
    const response = await api.put(`/bookings/${bookingId}`, bookingData);
    return response.data;
};

export const deleteBooking = async (bookingId) => {
    const response = await api.delete(`/bookings/${bookingId}`);
    return response.data;
};

export default { createBooking, getBookings, getBookingById, updateBooking, deleteBooking };