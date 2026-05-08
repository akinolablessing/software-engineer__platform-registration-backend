const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/software-engineer-platform');

        const adminExists = await User.findOne({ role: 'admin' });
        if (adminExists) {
            console.log('Admin already exists');
            process.exit();
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('Ayodeji@312', salt);

        await User.create({
            name: 'System Admin',
            email: 'akinolablessing1890@gmail.com',
            stack: 'Management',
            passportPhoto: 'na',
            paymentReceipt: 'na',
            role: 'admin',
            password: hashedPassword
        });

        console.log('Admin seeded successfully');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedAdmin();
