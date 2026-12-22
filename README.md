# JobTrack – Job Application Management System

JobTrack is a full-stack MERN application that helps users organize, manage, and track their job applications in one place. It provides a dashboard to monitor application progress and an interface to add, update, search, filter, and delete job application records.

## Features

- **Dashboard:** View total applications and application status statistics.
- **Application Management:** Create, view, update, and delete job applications.
- **Search:** Find applications using company names or job positions.
- **Status Filtering:** Filter applications by Applied, Interview, Offered, and Rejected.
- **Application Details:** Store company, position, location, application date, job link, and notes.
- **Success Feedback:** Display confirmation messages after successful operations.
- **Error Handling:** Provide feedback when an operation fails.
- **Responsive Interface:** Dark-themed user interface designed for convenient use across screen sizes.
## Screenshots

### Dashboard
![JobTrack Dashboard](screenshots/dashboard.png)

### Applications
![JobTrack Applications](screenshots/applications.png)

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | CSS |
| Routing | React Router DOM |
| Icons | Lucide React |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Environment Configuration | dotenv |
| Development Tools | VS Code, Code0 |

## Project Structure

```text
JobTrack/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── JobCard.jsx
│   │   │   ├── JobForm.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── pages/
│   │   │   ├── Applications.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── jobService.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── jobController.js
│   ├── models/
│   │   └── Job.js
│   ├── routes/
│   │   └── jobRoutes.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### 1. Clone the repository

```bash
git clone https://github.com/Shital-2005/JobTrack.git
cd JobTrack
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your MongoDB Atlas connection string. Use your own database username and password.

### 3. Start the backend

```bash
npm run dev
```

The backend server runs at:

```text
http://localhost:5000
```

API base URL:

```text
http://localhost:5000/api/jobs
```

### 4. Set up the frontend

Open another terminal:

```bash
cd client
npm install
```

### 5. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

Keep both frontend and backend terminals running while using the application.

## REST API Endpoints

Base URL: `/api/jobs`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Retrieve all job applications |
| POST | `/api/jobs` | Create a new job application |
| PUT | `/api/jobs/:id` | Update an existing application |
| DELETE | `/api/jobs/:id` | Delete an application |

### Example: Create a Job Application

**POST** `/api/jobs`

```json
{
  "company": "Google",
  "position": "Software Developer",
  "location": "Bangalore",
  "status": "Applied",
  "applicationDate": "2026-12-22",
  "jobLink": "https://careers.google.com/",
  "notes": "Application submitted successfully"
}
```

## Database Model

Each job application contains:

- Company name
- Job position
- Location
- Application status
- Application date
- Job posting URL
- Notes
- Created and updated timestamps

Application statuses:

- Applied
- Interview
- Offered
- Rejected

## Testing and Verification

The application was manually tested to verify the main functionality.

- Tested backend API endpoints using Postman.
- Verified MongoDB connectivity and CRUD operations.
- Tested creating, updating, retrieving, and deleting applications.
- Checked frontend search and status filtering.
- Verified success notifications for create, update, and delete operations.
- Ran the frontend production build using `npm run build`.

## Code0 Development Activities

Code0, a VS Code development assistant, was used during development to review the project and support implementation.

### Activity 1: Repository Exploration

- Used Code0 to inspect the existing project structure and configuration.
- Reviewed the frontend setup and identified the existing project components.
- Independently checked the actual folder structure and configuration files.

### Activity 2: Backend Code Review

- Used Code0 to review the Express server and MongoDB connection implementation.
- Evaluated middleware configuration, environment variables, database connectivity, and error handling.
- Independently tested the backend API endpoints using Postman.

### Activity 3: Frontend Architecture Review

- Used Code0 to review the React components, pages, and API service layer.
- Examined CRUD operations, search, filtering, loading states, and validation.
- Independently checked the frontend implementation and tested application management features.

### Activity 4: User Feedback and Error Handling

- Used Code0 to support improvements to success notifications, error feedback, and submission handling.
- Reviewed the suggested implementation and corrected the notification lifecycle issue.
- Independently tested success notifications after creating, updating, and deleting applications.

## Future Enhancements

- User authentication and authorization.
- Application reminders and interview scheduling.
- Resume and document management.
- Advanced analytics and application insights.
- Deployment with a production database.

## Author

Developed as a full-stack MERN application project.