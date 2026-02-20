const axios = require('axios');

const test = async () => {
    try {
        const loginRes = await axios.post('http://localhost:5001/api/auth/login', {
            email: 'coop@demo.com',
            password: 'demo123'
        });
        const coopId = loginRes.data.user.id;
        console.log('Coop ID:', coopId);

        const res = await axios.get(`http://localhost:5001/api/cooperative/all-listings/${coopId}`);
        console.log('Response:', JSON.stringify(res.data, null, 2));
    } catch (err) {
        console.error(err.message);
    }
};

test();
