# SortMyScene - Event Ticket Booking Platform

## Overview

SortMyScene is a full-stack event ticket booking platform that allows users to register, log in, browse events, select seats, reserve tickets, and manage bookings. The application implements real-time seat reservation logic with automatic reservation expiry to prevent seat blocking and ensure fair booking availability.

---

## Features

### User Authentication

* User Registration
* User Login
* JWT-based Authentication

### Event Management

* View Available Events
* Event Details Page
* Dynamic Event Listing

### Seat Booking System

* Interactive Seat Layout
* Seat Selection
* Seat Reservation
* Reserved Seat Status Tracking
* Booked Seat Management

### Reservation Expiry System

* Automatic Seat Release after Reservation Expiry
* Background Cleanup Process
* Prevents Permanent Seat Blocking

### User Interface

* Responsive Design
* Tailwind CSS Styling
* Toast Notifications
* Modern Navigation Bar

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS
* React Hot Toast

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs

### Database

* MongoDB Atlas

---

## Project Structure

```text
sortmyscene-assignment

├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
DATABASE_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Run Backend:

```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

### Events

```http
GET /api/events
POST /api/events
```

### Seats

```http
POST /api/seats/generate
GET /api/seats/:eventId
```

### Reservations

```http
POST /api/reservations
POST /api/reservations/confirm
```

---

## Reservation Workflow

1. User selects an event.
2. Available seats are displayed.
3. User selects seats.
4. Seats are marked as reserved.
5. If booking is not completed within the configured duration, seats are automatically released.
6. Other users can then reserve those seats again.

---

## Author

Nishant Salekar

B.E. Information Technology
Rajiv Gandhi Institute of Technology, Mumbai

GitHub: https://github.com/nishant-salekar
