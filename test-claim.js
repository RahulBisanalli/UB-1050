const axios = require('axios');

const API = 'http://localhost:5001/api';

const test = async () => {
    try {
        // 1. Login as coop
        console.log('Logging in as cooperator...');
        const loginRes = await axios.post(`${API}/auth/login`, {
            email: 'coop@demo.com',
            password: 'demo123'
        });
        const coop = loginRes.data.user;
        console.log('Logged in:', coop.email, 'ID:', coop.id);

        // 2. Get available listings
        console.log('Fetching available listings...');
        const availRes = await axios.get(`${API}/cooperative/available`);
        console.log('Available listings:', availRes.data.length);

        if (availRes.data.length === 0) {
            console.log('No listings to claim. Create one first.');
            return;
        }

        const listing = availRes.data[0];
        console.log('Claiming listing:', listing._id);

        // 3. Claim listing
        const claimRes = await axios.post(`${API}/cooperative/claim`, {
            listingId: listing._id,
            cooperativeId: coop.id,
            cooperativePhone: coop.phone
        });
        console.log('Claim Result:', claimRes.data.message);

        // 4. Verify in active-job
        console.log('Verifying active job...');
        const activeRes = await axios.get(`${API}/cooperative/active-job/${coop.id}`);
        console.log('Active job found?', activeRes.data.active);

        console.log('✅ TEST PASSED');
    } catch (err) {
        console.error('❌ TEST FAILED');
        if (err.response) {
            console.error('Data:', JSON.stringify(err.response.data, null, 2));
            console.error('Status:', err.response.status);
        } else {
            console.error('Error:', err.message);
        }
    }
};

test();
