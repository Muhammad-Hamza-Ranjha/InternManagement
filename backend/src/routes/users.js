const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Middleware to protect routes
const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            res.status(401).json({ message: 'Not authorized' });
        }
    } else {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') next();
    else res.status(403).json({ message: 'Not authorized as admin' });
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            if (req.body.password) {
                user.password = req.body.password;
            }

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
                token: jwt.sign({ id: updatedUser._id, role: updatedUser.role, name: updatedUser.name, email: updatedUser.email }, process.env.JWT_SECRET, {
                    expiresIn: '30d',
                }),
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @desc    Get all approved interns
// @route   GET /api/users/interns
// @access  Private/Admin
router.get('/interns', protect, admin, async (req, res) => {
    try {
        // Find interns who are approved
        const interns = await User.find({ role: 'intern', isApproved: true }).select('-password');
        res.json(interns);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @desc    Get pending approval interns
// @route   GET /api/users/pending
// @access  Private/Admin
router.get('/pending', protect, admin, async (req, res) => {
    try {
        const interns = await User.find({ role: 'intern', isApproved: false }).select('-password');
        res.json(interns);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @desc    Approve intern
// @route   PUT /api/users/:id/approve
// @access  Private/Admin
router.put('/:id/approve', protect, admin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            user.isApproved = true;
            await user.save();
            res.json({ message: 'User approved' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// @desc    Delete/Reject user
// @route   DELETE /api/users/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            await user.deleteOne();
            res.json({ message: 'User removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
