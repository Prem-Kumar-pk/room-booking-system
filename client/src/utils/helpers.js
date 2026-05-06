export const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

export const calculateTotalPrice = (pricePerNight, numberOfNights) => {
    return pricePerNight * numberOfNights;
};

export const isRoomAvailable = (bookedDates, checkInDate, checkOutDate) => {
    return !bookedDates.some(({ startDate, endDate }) => {
        return (new Date(checkInDate) < new Date(endDate) && new Date(checkOutDate) > new Date(startDate));
    });
};