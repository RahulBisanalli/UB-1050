const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'server', '.env') });
const { sendSms } = require('./server/utils/twilio');

const test = async () => {
    const to = '7483219228';
    console.log(`Sending test SMS to ${to}...`);
    const result = await sendSms(to, 'EcoConnect Test SMS');
    console.log('Result:', result);
    process.exit(0);
};

test();
