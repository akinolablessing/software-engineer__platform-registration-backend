const User = require('../models/User');

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
    try {
        const { name, email, stack } = req.body;
        // const passportPhoto = req.files['passportPhoto'] ? req.files['passportPhoto'][0].path : null;
        // const paymentReceipt = req.files['paymentReceipt'] ? req.files['paymentReceipt'][0].path : null;

        const passportPhoto =
            req.files &&
                req.files['passportPhoto']
                ? req.files['passportPhoto'][0].path
                : null;

        const paymentReceipt =
            req.files &&
                req.files['paymentReceipt']
                ? req.files['paymentReceipt'][0].path
                : null;

        if (!passportPhoto || !paymentReceipt) {
            return res.status(400).json({ message: 'Both images are required' });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = await User.create({
            name,
            email,
            stack,
            passportPhoto,
            paymentReceipt
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                stack: user.stack
            });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
const getUsers = async (req, res) => {
    try {
        const users = await User.find({ role: 'user' });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Approve user
// @route   PUT /api/users/:id/approve
// @access  Private/Admin
const approveUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            user.status = 'approved';
            await user.save();
            res.json({ message: 'User approved successfully' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { registerUser, getUsers, approveUser };
