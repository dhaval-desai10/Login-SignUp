import User from '../modules/user.js';
import jwt from 'jsonwebtoken';

// Login controller
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password.' });
        }
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password.' });
        }
        const token = generateToken(user._id);
        res.status(200).json({
            message: 'Login successful',
            user: {
                firstName: user.firstName,
                lastName: user.lastName,
                phoneNumber: user.phoneNumber,
                email: user.email,
                createdAt: user.createdAt
            },
            token,
        });
    } catch (err) {
        res.status(500).json({ message: 'Login failed', error: err.message });
    }
};

// Helper to generate JWT
function generateToken(userId) {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || '2d',
    });
}

// Registration controller
export const register = async (req, res) => {
    try {
        const { firstName, lastName, phoneNumber, email, password } = req.body;
        // Check if user exists
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: 'User already exists with this email.' });
        }
        // Create user
        const user = await User.create({ firstName, lastName, phoneNumber, email, password });
        // Generate JWT
        const token = generateToken(user._id);
        res.status(201).json({
            message: 'Registration successful',
            user: { firstName, lastName, phoneNumber, email, createdAt: user.createdAt },
            token,
        });
    } catch (err) {
        res.status(500).json({ message: 'Registration failed', error: err.message });
    }
};
