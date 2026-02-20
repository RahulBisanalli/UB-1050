# EcoConnect - Waste Management Platform

EcoConnect is a modern waste recycling platform that connects Urban Users with Waste Cooperatives.

## Features
- **OTP Verification**: Both Pickup and Final Processing OTPs are sent to the Urban User for security.
- **Location Awareness**: GPS identification and manual address entry for precise pickups.
- **Smart Dashboard**: Role-based dashboards for Urban Users and Cooperatives.
- **eBazar**: Integrated marketplace for eco-friendly products.

## Technology Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express, MongoDB.
- **SMS**: Twilio API.

## Setup Instructions

### 1. Prerequisites
- Node.js (v16 or higher)
- MongoDB (Local or Atlas)

### 2. Environment Variables
Check the `server/.env` file. It already contains:
- `MONGODB_URI`
- `TWILIO_SID` & `TWILIO_AUTH_TOKEN`
- `TWILIO_PHONE`
- `JWT_SECRET`

### 3. Installation & Running

#### Open Terminal 1 (Server)
```bash
cd server
npm install
node index.js
```

#### Open Terminal 2 (Client)
```bash
cd client
npm install
npm run dev
```

### 4. Demo Accounts
- **Urban User**: `urban@demo.com` / `demo123`
- **Cooperative**: `coop@demo.com` / `demo123`

---
*Created with care by EcoConnect Team.*
