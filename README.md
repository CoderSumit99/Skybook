# ✈️ SkyBook — Flight Tracking & Seat Booking

A full-stack MERN (MongoDB, Express, React, Node.js) flight booking platform with live tracking, interactive seat maps, and booking management.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB running locally (`mongod`) OR a MongoDB Atlas URI

### 1. Install Dependencies

```bash
# Server
cd server && npm install

# Client
cd ../client && npm install
```

### 2. Configure Environment (optional)

Create `server/.env`:
```env
MONGO_URI=mongodb://localhost:27017/skybook
JWT_SECRET=your_super_secret_key_here
PORT=5000
```

### 3. Start the Server

```bash
cd server
node index.js
# ✅ MongoDB connected
# ✅ Seeded 24 sample flights
# 🚀 Server running on port 5000
```

### 4. Start the Client

```bash
cd client
npm start
# Opens http://localhost:3000
```

---

## 📁 Project Structure

```
skybook/
├── server/
│   ├── index.js              # Express app + auto-seed flights
│   ├── models/
│   │   ├── User.js           # User schema (bcrypt passwords)
│   │   ├── Flight.js         # Flight + embedded seat schema
│   │   └── Booking.js        # Booking records
│   ├── routes/
│   │   ├── auth.js           # POST /api/auth/login|register
│   │   ├── flights.js        # GET /api/flights, /search, /:id
│   │   └── bookings.js       # GET|POST|DELETE /api/bookings
│   └── middleware/auth.js    # JWT verification middleware
│
└── client/src/
    ├── context/AuthContext.js # Global JWT auth state
    ├── components/Navbar.js   # Sticky responsive navbar
    └── pages/
        ├── Home.js            # Hero + search form + popular routes
        ├── SearchResults.js   # Flight cards w/ sort & filter sidebar
        ├── FlightDetail.js    # Interactive seat map + 2-step booking
        ├── Tracking.js        # Live departure board with clock
        ├── MyBookings.js      # Booking dashboard + cancel
        └── AuthPage.js        # Login / register with animation
```

---

## ✨ Features

### 🔍 Flight Search
- Search by origin city, destination city, and date
- Popular route shortcuts on the homepage
- Dropdowns with 10 major cities

### 📋 Search Results
- Sortable by price, departure time, or duration
- Filter by cabin class (Economy / Business / First)
- Sidebar filters + price cards per class per flight
- Status badges (On Time, Delayed, Boarding, Departed)

### 💺 Interactive Seat Map
- Full 30-row × 6-column cabin visualization
- Color-coded: First (purple), Business (blue), Economy (green)
- Window seats highlighted in yellow
- Booked seats shown and non-clickable
- Selected seat animates with ring highlight
- 2-step booking: select seat → enter passenger details

### 🎫 Booking Confirmation
- Beautiful boarding-pass style confirmation card
- Unique booking reference (e.g. `SBAK72X`)
- Full details: route, times, gate, terminal, seat, price

### 📡 Live Tracking Board
- Airport-style dark departure board UI
- Live digital clock
- Real-time search by flight number, city, or code
- Filter by status: All / On Time / Delayed / Boarding / Departed
- Auto-refreshes every 30 seconds
- Click any row to view full flight details

### 📂 My Bookings
- Stats dashboard (total bookings, active, spent)
- Ticket-style booking cards with dashed separator
- Cancel booking with seat release back to pool
- Separated active / cancelled views

### 🔐 Authentication
- JWT-based login and registration
- Persistent login via localStorage
- Protected routes (My Bookings)
- User avatar in navbar

---

## 🎨 Design System

| Element | Value |
|---|---|
| Display Font | Syne (800 weight) |
| Body Font | DM Sans |
| Primary | `#0057ff` (sky blue) |
| Accent | `#7c3aed` (violet) |
| Success | `#10b981` (emerald) |
| Warning | `#f59e0b` (amber) |
| Theme | Light UI + Dark tracking board |

---

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | Login, returns JWT |
| GET | `/api/flights` | ❌ | All flights (tracking board) |
| GET | `/api/flights/search?from=&to=&date=` | ❌ | Search flights |
| GET | `/api/flights/:id` | ❌ | Flight detail with seats |
| GET | `/api/bookings/my` | ✅ | User's bookings |
| POST | `/api/bookings` | ✅ | Create booking |
| DELETE | `/api/bookings/:id` | ✅ | Cancel booking |
