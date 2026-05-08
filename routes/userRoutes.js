const express = require('express');
const router = express.Router();
const { registerUser, getUsers, approveUser } = require('../controllers/userController');
const { protect, admin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/register', upload.fields([
    { name: 'passportPhoto', maxCount: 1 },
    { name: 'paymentReceipt', maxCount: 1 }
]), registerUser);

router.get('/', protect, admin, getUsers);
router.put('/:id/approve', protect, admin, approveUser);

module.exports = router;
