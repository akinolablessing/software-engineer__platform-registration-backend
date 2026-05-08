const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name']
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true
    },
    stack: {
        type: String,
        required: [true, 'Please select a stack']
    },
    passportPhoto: {
        type: String,
        required: [true, 'Please upload a passport photo']
    },
    paymentReceipt: {
        type: String,
        required: [true, 'Please upload a payment receipt']
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    password: {
        type: String,
        required: function() { return this.role === 'admin'; }
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('User', userSchema);
