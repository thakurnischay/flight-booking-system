# ✈️ Flight Booking System – Full Stack Assignment

This project is a full-stack **Flight Booking System** developed as part of a technical assignment to demonstrate backend logic, database design, and API integration skills.

The system supports **dynamic surge pricing**, **wallet-based booking**, **PDF ticket generation**, and **booking history tracking**, along with a simple frontend UI.

---

## 🚀 Features

### Backend (Node.js + Express)
- Flight listing from MySQL database
- Dynamic surge pricing logic
- Wallet balance validation & deduction
- Flight booking with PNR generation
- PDF ticket generation
- Booking history API

### Frontend (HTML + CSS + JavaScript)
- View available flights
- Book a flight
- View booking confirmation
- View booking history

---

## 🧠 Surge Pricing Logic (Brain Task)

- Each flight tracks booking attempts.
- If **3 booking attempts occur within 5 minutes**, the flight price increases by **10%**.
- If **no attempts occur for 10 minutes**, the price resets to the base price.
- All logic is **database-driven**, ensuring persistence and correctness.

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Frontend:** HTML, CSS, Vanilla JavaScript
- **PDF Generation:** pdfkit
- **Others:** uuid, mysql2, cors

---

## 📁 Project Structure

## ⚙️ Setup Instructions

### 1️⃣ Database Setup (MySQL)

Create database and tables:

```sql
CREATE DATABASE flight_system;
USE flight_system;

CREATE TABLE flights (
  id INT AUTO_INCREMENT PRIMARY KEY,
  flight_id VARCHAR(20),
  airline VARCHAR(50),
  departure_city VARCHAR(50),
  arrival_city VARCHAR(50),
  base_price INT,
  current_price INT,
  last_attempt TIMESTAMP,
  attempt_count INT DEFAULT 0
);

CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  passenger_name VARCHAR(100),
  flight_id VARCHAR(20),
  airline VARCHAR(50),
  route VARCHAR(100),
  price_paid INT,
  pnr VARCHAR(20),
  booking_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE wallet (
  id INT PRIMARY KEY,
  balance INT
);

INSERT INTO wallet VALUES (1, 50000);
