# Inventory Management System

A full-stack CRUD application for managing inventory, categories, and suppliers.

## Project Structure

- `backend/`: Node.js Express API.
- `frontend/`: React + Vite application.

## Getting Started

Follow these steps to run the project locally after cloning:

### 1. Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v16+) installed.

### 2. Backend Setup

1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   The API will be available at `http://localhost:5000`.

### 3. Frontend Setup

1. Open another terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The application will be available at the URL shown in your terminal (usually `http://localhost:5173`).

## Dependencies

- **Backend:** Express, SQLite3 (Better-SQLite3), CORS, Dotenv, Nodemon.
- **Frontend:** React, React Router, Axios, Lucide React, Vite.
