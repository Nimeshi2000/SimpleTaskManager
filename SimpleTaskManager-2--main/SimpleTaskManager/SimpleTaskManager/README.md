# Simple Task Manager

A full-stack web application built with React, Node.js, Express, and MongoDB. It allows users to manage their daily tasks efficiently. By default, it uses a local instance of MongoDB.

## Features

- **Frontend**: React.js with functional components and hooks. Styled using Tailwind CSS.
- **Backend**: Node.js and Express.js REST API.
- **Database**: MongoDB via Mongoose.
- **Capabilities**:
  - Add new tasks with title and description.
  - View all tasks sorted by the latest created.
  - Toggle a task status between "Pending" and "Completed".
  - Delete a task.

## Prerequisites

Before running this project, make sure you have the following installed:

- [Node.js](https://nodejs.org/en/) (v16 or higher)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally on `localhost:27017`

## Getting Started

### 1. Setup Backend

1. Open a terminal and navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Express server:

   ```bash
   npm run dev
   ```

   *The server will run on <http://localhost:5000> and connect to the local MongoDB database `taskmanager`.*

### 2. Setup Frontend

1. Open a new terminal and navigate to the frontend directory:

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

   *The application will open in your default browser, usually on <http://localhost:5173>.*

## Project Structure (MVC Architecture)

- **backend/**
  - `models/`: Mongoose database schemas
  - `controllers/`: Request handling logic
  - `routes/`: Express route definitions
  - `config/`: Database and environment configuration
  - `server.js`: Application entry point
- **frontend/**
  - `src/components/`: Reusable React components (TaskCard, TaskForm)
  - `src/pages/`: Application pages (Dashboard)
  - `src/services/`: API integration using Axios
  - `src/App.jsx`: Main React application component
