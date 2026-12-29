# Full-Stack-LUT-course Szymon Jucha

This repository contains my coursework exercises, learning diary, and final MERN project.

## Repository Structure
- `Coursework/` - learning and example exercises from videos
- `Project/` - MERN application (**Workout Log**)
- `LearningDiary.md` - learning notes from each stage
- `VIDEO.md` - link to short video of running application

## Project: Workout Log
Workout Log is a workout tracking app built with MongoDB, Express, React, and Node.js. After logging in, you can record exercises, track sets/reps/weight, edit or delete logs, filter by muscle group, search by exercise name, and see live summary stats.
User authentication is based on the example project. The rest, like data model or live stats, were built separately for the project.

### Tech Stack
- **Backend:** Node.js, Express, Mongoose, MongoDB Atlas, JWT, bcryptjs
- **Frontend:** React, Vite, React Router

## How to run locally
Requires Node.js 20.6+ and a MongoDB database
### 1. Environment variables
Create a `.env` file inside the `Project` folder (example in .env.example) and fill in your values
### 2. Start the backend:
```
cd Project
npm install
npm run server
```
The backend will start on http://localhost:5000
### 3. Start the frontend:
In second terminal run
```
cd Project/frontend
npm install
npm run dev
```
### 4. Open the app on http://localhost:5173
