const { body, validationResult } = require('express-validator');

const validateRegister = [
    body('username').notEmpty().withMessage('Username is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
        next();
    }
];

const validateLogin = [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
        next();
    }
];

const validateBooking = [
    body('room').notEmpty().withMessage('Room ID is required'),
    body('checkInDate').isISO8601().withMessage('Check-in date must be a valid date'),
    body('checkOutDate').isISO8601().withMessage('Check-out date must be a valid date'),
    body('numberOfGuests').isInt({ gt: 0 }).withMessage('Number of guests must be at least 1'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
        next();
    }
];

const validateRoom = [
    body('name').notEmpty().withMessage('Room name is required'),
    body('capacity').isInt({ gt: 0 }).withMessage('Capacity must be a positive integer'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
        next();
    }
];

module.exports = { validateRegister, validateLogin, validateBooking, validateRoom };