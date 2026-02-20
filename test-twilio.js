const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, 'server', '.env') });
const twilio = require('twilio');

async function testTwilio() {
    console.log('Testing Twilio with SID:', process.env.TWILIO_SID);
    const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
    try {
        const message = await client.messages.create({
            body: 'EcoConnect: Test message from your new Twilio account!',
            from: process.env.TWILIO_PHONE,
            to: '+917022263747'
        });
        console.log('✅ SMS Sent Successfully! SID:', message.sid);
    } catch (error) {
        console.error('❌ SMS Failed:', error.message);
    }
}

testTwilio().then(() => process.exit(0));
