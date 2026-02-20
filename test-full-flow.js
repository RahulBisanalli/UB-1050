const axios = require('axios');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'server', '.env') });
const mongoose = require('mongoose');
const OTP = require('./server/models/OTP');
const WasteList = require('./server/models/WasteList');

const API = 'http://localhost:5001/api';

const testFlow = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ DB Connected');

        // 1. Urban Login
        console.log('1. Logging in as urban user...');
        const urbanLogin = await axios.post(`${API}/auth/login`, {
            email: 'urban@demo.com',
            password: 'demo123'
        });
        const urban = urbanLogin.data.user;
        const urbanToken = urbanLogin.data.token;

        // 2. Create Listing
        console.log('2. Creating listing...');
        const createRes = await axios.post(`${API}/waste/create`, {
            userId: urban.id,
            items: [{ type: 'Plastic', quantity: '5' }],
            pickupLocation: { lat: 12.9716, lng: 77.5946, address: 'Test Suite, Road 1' }
        });
        const listingId = createRes.data._id;
        console.log('Listing created:', listingId);

        // 3. Coop Login
        console.log('3. Logging in as cooperative...');
        const coopLogin = await axios.post(`${API}/auth/login`, {
            email: 'coop@demo.com',
            password: 'demo123'
        });
        const coop = coopLogin.data.user;

        // 4. Claim Listing
        console.log('4. Claiming listing...');
        await axios.post(`${API}/cooperative/claim`, {
            listingId,
            cooperativeId: coop.id,
            cooperativePhone: coop.phone
        });
        console.log('Listing claimed');

        // 5. Get Pickup OTP from DB
        const pickupOtpRecord = await OTP.findOne({ listingId, type: 'pickup' });
        const pickupOtp = pickupOtpRecord.code;
        console.log('Pickup OTP from DB:', pickupOtp);

        // 6. Verify Pickup
        console.log('6. Verifying pickup...');
        await axios.post(`${API}/cooperative/verify-pickup`, {
            listingId,
            otp: pickupOtp
        });
        console.log('Pickup verified');

        // 7. Upload Video
        console.log('7. Uploading video...');
        await axios.post(`${API}/cooperative/upload-video`, {
            listingId,
            videoData: true
        });
        console.log('Video uploaded');

        // 8. Urban Approve Video
        console.log('8. Urban approving video...');
        await axios.post(`${API}/waste/approve-video`, { listingId });
        console.log('Video approved');

        // 9. Get Processing OTP from DB
        const procOtpRecord = await OTP.findOne({ listingId, type: 'processing' });
        const procOtp = procOtpRecord.code;
        console.log('Processing OTP from DB:', procOtp);

        // 10. Verify Processing
        console.log('10. Verifying processing & completing...');
        const completeRes = await axios.post(`${API}/cooperative/verify-processing`, {
            listingId,
            otp: procOtp,
            actualWeight: 5.2,
            notes: 'Test completion'
        });
        console.log('Transaction status:', completeRes.data.message);
        console.log('Coop Earning:', completeRes.data.coopEarning);

        // 11. Verify History
        console.log('11. Verifying history...');
        const historyRes = await axios.get(`${API}/cooperative/all-listings/${coop.id}`);
        const found = historyRes.data.history.find(h => h._id === listingId);
        console.log('Listing found in history?', !!found);

        if (found) {
            console.log('✅ FULL FLOW TEST PASSED');
        } else {
            console.log('❌ TEST FAILED: Listing not in history');
        }

        process.exit(0);
    } catch (err) {
        console.error('❌ TEST FAILED');
        if (err.response) {
            console.error('Data:', JSON.stringify(err.response.data, null, 2));
            console.error('Status:', err.response.status);
        } else {
            console.error('Error:', err);
        }
        process.exit(1);
    }
};

testFlow();
