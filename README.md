# Employee Management System (EMS)

A full-stack web application for managing employee records efficiently.

## Features

- Add, update, delete, and view employee details
- Form validation
- Search and filtering functionality
- Responsive UI
- Table and card view modes

## Technology Stack

- **Frontend:** React JS, CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB

## Project Structure

```
project-root/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmployeeForm.jsx
│   │   │   └── ViewEmployees.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── backend/           # Node.js backend
    ├── server.js
    ├── package.json
    └── .env
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or cloud service like MongoDB Atlas)

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start MongoDB service (if using local MongoDB).

4. Start the backend server:
   ```
   npm start
   ```
   or for development:
   ```
   npm run dev
   ```

   The server will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

   The app will be available at http://localhost:5173

## Usage

- **View Employees:** Displays all employees in table or card format with search and filter options.
- **Add Employee:** Form to add new employee with validation.
- **Edit Employee:** Pre-filled form to update employee details.
- **Delete Employee:** Confirmation dialog before deleting.

## API Endpoints

- `GET /api/employees` - Get all employees
- `POST /api/employees` - Add new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## Employee Fields

- Employee ID (unique)
- Name
- Email (unique)
- Phone
- Department
- Designation
- Salary (numeric)
- Date of Joining