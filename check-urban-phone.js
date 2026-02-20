const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'server', '.env') });
const mongoose = require('mongoose');
const User = require('./server/models/User');
const WasteList = require('./server/models/WasteList');

const check = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const listing = await WasteList.findOne({ status: 'claimed' }).populate('urbanUser');
        if (listing) {
            console.log('Claimed Listing Found:', listing._id);
            console.log('Urban User Name:', listing.urbanUser?.name);
            console.log('Urban User Phone:', listing.urbanUser?.phone);
        } else {
            console.log('No claimed listing found');
        }

        const urban = await User.findOne({ email: 'urban@demo.com' });
        if (urban) {
            console.log('Urban User in DB:', urban.email);
            console.log('Urban User Phone in DB:', urban.phone);
        }

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

check();
