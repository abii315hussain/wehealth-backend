Multi-Tenant Clinic Outcome Tracking System

This project is a multi-tenant clinic outcome tracking application built with Node.js, MongoDB, and React.
Each clinic acts as an independent tenant, meaning users and outcomes are isolated per clinic.

1. Install Dependencies

Clone the repository and install dependencies for both backend and frontend.

git clone <repository-url>
cd project-folder
Backend
cd backend
npm install
Frontend
cd frontend
npm install
2. Database Setup (MongoDB)

Create a .env file inside the backend folder.

Example:

MONGO_DB_USER=abid33
MONGO_DB_PASSWORD=4DUt3D7UpJVUCnNu
MONGO_DB_NAME=wehealth
MONGO_DB_DEV_NAME=wehealt

You can also use MongoDB Atlas:

MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/clinic_outcomes
3. Run Seed Script

The seed script will create:

Roles (Admin, User)

Two clinics

Admin users for each clinic

Run the seed script:

npm run seed

This ensures the system has initial data required to log in.

4. Start the Backend

Inside the backend folder:

npm run dev

Backend will run on:

http://localhost:5000
5. Start the Frontend

Inside the frontend folder:

npm run dev

Frontend will run on:

http://localhost:5173
6. Test Credentials

Two clinics are created via seed script.

Clinic 1
Email: admin.clinic1@admin.com
Password: admin123456
Clinic: clinic1

Clinic 1
Email: admin.clinic2@admin.com
Password: admin123456
Clinic: clinic2

Each admin user can only access outcomes belonging to their own clinic.