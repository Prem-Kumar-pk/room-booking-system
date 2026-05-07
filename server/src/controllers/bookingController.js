const Booking = require('../models/Booking');

// Create booking
exports.createBooking = async (req, res) => {
    try {
        const { room, checkInDate, checkOutDate, numberOfGuests } = req.body;

        if (!room) return res.status(400).json({ message: 'Room is required' });

        // Check checkOut is after checkIn
        if (new Date(checkInDate) >= new Date(checkOutDate)) {
            return res.status(400).json({ message: 'Check-out date must be after check-in date' });
        }

        // Check checkIn is not in the past
        if (new Date(checkInDate) < new Date().setHours(0, 0, 0, 0)) {
            return res.status(400).json({ message: 'Check-in date cannot be in the past' });
        }

        // Overlapping booking check
        const overlappingBooking = await Booking.findOne({
            room,
            status: { $ne: 'cancelled' },
            $or: [
                {
                    checkInDate: { $lt: new Date(checkOutDate) },
                    checkOutDate: { $gt: new Date(checkInDate) }
                }
            ]
        });

        if (overlappingBooking) {
            return res.status(400).json({
                message: 'Room is already booked for the selected dates',
                conflictDates: {
                    checkIn: overlappingBooking.checkInDate,
                    checkOut: overlappingBooking.checkOutDate
                }
            });
        }

        const booking = new Booking({
            room,
            user: req.user.id,
            checkInDate,
            checkOutDate,
            numberOfGuests,
        });

        await booking.save();
        const populated = await booking.populate('room', 'name price');
        res.status(201).json(populated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all bookings for logged-in user
exports.getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id })
            .populate('room', 'name price capacity')
            .sort({ createdAt: -1 });
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get booking by ID
exports.getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findOne({ _id: req.params.id, user: req.user.id })
            .populate('room', 'name price capacity');
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update booking
exports.updateBooking = async (req, res) => {
    try {
        const { checkInDate, checkOutDate, numberOfGuests } = req.body;

        // Get current booking first
        const currentBooking = await Booking.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!currentBooking) return res.status(404).json({ message: 'Booking not found' });

        // Check checkOut is after checkIn
        if (new Date(checkInDate) >= new Date(checkOutDate)) {
            return res.status(400).json({ message: 'Check-out date must be after check-in date' });
        }

        // Check checkIn is not in the past
        if (new Date(checkInDate) < new Date().setHours(0, 0, 0, 0)) {
            return res.status(400).json({ message: 'Check-in date cannot be in the past' });
        }

        // Overlapping check — exclude current booking
        const overlappingBooking = await Booking.findOne({
            room: currentBooking.room,
            _id: { $ne: req.params.id },
            status: { $ne: 'cancelled' },
            $or: [
                {
                    checkInDate: { $lt: new Date(checkOutDate) },
                    checkOutDate: { $gt: new Date(checkInDate) }
                }
            ]
        });

        if (overlappingBooking) {
            return res.status(400).json({
                message: 'Room is already booked for the selected dates',
                conflictDates: {
                    checkIn: overlappingBooking.checkInDate,
                    checkOut: overlappingBooking.checkOutDate
                }
            });
        }

        const booking = await Booking.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { checkInDate, checkOutDate, numberOfGuests },
            { new: true, runValidators: true }
        ).populate('room', 'name price capacity');

        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.status(200).json(booking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Cancel/Delete booking
exports.deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findOneAndDelete({ _id: req.params.id, user: req.user.id });
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.status(200).json({ message: 'Booking cancelled successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};