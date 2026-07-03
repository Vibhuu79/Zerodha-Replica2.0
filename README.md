# Zerodha Replica

A full-stack replica of the popular trading platform **Zerodha**, featuring a public-facing website, a secure trading dashboard, and a comprehensive backend API.

## Features

- **Frontend Website**: A pixel-perfect replication of Zerodha's landing pages (Home, About, Products, Pricing, Support).
- **OTP-Based Onboarding Flow**: Secure multi-step signup process with randomized OTP generation, countdown timers, and profile creation.
- **Trading Dashboard**: A protected, authenticated dashboard where users can view Holdings, Positions, Orders, and execute Buy/Sell actions.
- **REST API Backend**: Node.js & Express server connected to MongoDB, managing secure user sessions, orders, and OTP logic.

## Tech Stack

- **Frontend**: React.js, React Router DOM, Bootstrap
- **Dashboard**: React.js, Chart.js, React Router DOM
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose

## Project Structure

The project is split into three main directories, each functioning as its own independent application:

- `/frontend`: The public-facing Zerodha website. Runs on port `3000`.
- `/dashboard`: The secure trading platform. Runs on port `3001`.
- `/backend`: The REST API server and database connection. Runs on port `3002`.

## Local Setup

### 1. Backend Server
Navigate to the `backend` directory, install dependencies, and start the server.
```bash
cd backend
npm install
npm start
```
*Note: Make sure to create a `.env` file in the backend directory with your `MONGO_URL`.*

### 2. Frontend Website
Navigate to the `frontend` directory, install dependencies, and start the app.
```bash
cd frontend
npm install
npm start
```
*The frontend will run on `http://localhost:3000`.*

### 3. Dashboard
Navigate to the `dashboard` directory, install dependencies, and start the app.
```bash
cd dashboard
npm install
# For Windows PowerShell:
$env:PORT=3001; npm start
# For Mac/Linux:
PORT=3001 npm start
```
*The dashboard will run on `http://localhost:3001`.*

## License
This project is built for educational and demonstration purposes.
