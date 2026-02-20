const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'server', '.env') });
const mongoose = require('mongoose');
const User = require('./server/models/User');
const WasteList = require('./server/models/WasteList');
const Transaction = require('./server/models/Transaction');

const check = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected');

        const coop = await User.findOne({ email: 'coop@demo.com' });
        if (!coop) {
            console.log('❌ Coop not found');
            process.exit(1);
        }
        console.log('Coop ID:', coop._id);

        const available = await WasteList.find({ status: 'pending' });
        console.log('Available Pending count:', available.length);

        const active = await WasteList.find({
            cooperator: coop._id,
            status: { $in: ['claimed', 'pickup_verified', 'processing', 'video_uploaded', 'approved'] }
        });
        console.log('Coop Active count:', active.length);
        active.forEach(l => console.log(`- ${l._id} (${l.status})`));

        const history = await WasteList.find({
            cooperator: coop._id,
            status: 'completed'
        });
        console.log('Coop History count (WasteList):', history.length);

        const transactions = await Transaction.find({ cooperativeId: coop._id });
        console.log('Coop Transaction count:', transactions.length);

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

check();
