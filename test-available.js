const axios = require('axios');
const API = 'http://localhost:5001/api';

const check = async () => {
    try {
        const res = await axios.get(`${API}/cooperative/available`);
        console.log('Available Listings:', res.data.length);
        if (res.data.length > 0) {
            console.log('First listing status:', res.data[0].status);
            console.log('ID:', res.data[0]._id);
        }
    } catch (err) {
        console.error('Error:', err.message);
    }
};

check();
