const axios = require('axios');

const API = 'http://localhost:5001/api';

const test = async () => {
    try {
        // 1. Login as urban user
        console.log('Logging in as urban user...');
        const loginRes = await axios.post(`${API}/auth/login`, {
            email: 'urban@demo.com',
            password: 'demo123'
        });
        const user = loginRes.data.user;
        console.log('Logged in:', user.email, 'ID:', user.id);

        // 2. Create listing
        console.log('Creating listing...');
        const createRes = await axios.post(`${API}/waste/create`, {
            items: [{ type: 'Plastic', quantity: '5' }],
            userId: user.id,
            pickupLocation: {
                lat: 12.9716,
                lng: 77.5946,
                address: 'Test Address'
            }
        });
        console.log('Listing created:', createRes.data._id);

        // 3. Verify it appears in my-listings
        console.log('Verifying in my-listings...');
        const myRes = await axios.get(`${API}/waste/my-listings/${user.id}`);
        console.log('My listings count:', myRes.data.length);

        console.log('✅ TEST PASSED');
    } catch (err) {
        console.error('❌ TEST FAILED');
        if (err.response) {
            console.error('Data:', JSON.stringify(err.response.data, null, 2));
            console.error('Status:', err.response.status);
        } else {
            console.error('Error Message:', err.message);
            console.error('Error Code:', err.code);
            console.error('Full Error:', err);
        }
    }
};

test();
