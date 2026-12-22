# JobTrack – Job Application Management System

JobTrack is a full-stack MERN application designed to help users organize, manage, and track their job applications in one place. It provides a centralized dashboard to monitor application progress and an easy-to-use interface to create, view, update, search, filter, and delete job application records.

The application demonstrates full-stack development using React.js, Node.js, Express.js, and MongoDB, following a structured frontend and backend architecture.

## Features

- **Dashboard:** View the total number of applications and application status statistics.
- **Application Management:** Create, view, update, and delete job applications.
- **Search:** Find applications using company names or job positions.
- **Status Filtering:** Filter applications by Applied, Interview, Offered, and Rejected.
- **Application Details:** Store company name, job position, location, application date, job link, and notes.
- **Success Notifications:** Display confirmation messages after successfully creating, updating, or deleting applications.
- **Error Handling:** Provide feedback when an operation fails.
- **Responsive Interface:** Dark-themed user interface designed for convenient use across different screen sizes.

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
| Routing | React Router DOM (dependency included) |
| Icons | Lucide React |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Environment Configuration | dotenv |
| Development Tools | VS Code, Code0, Postman, Git, GitHub |

## Application Architecture

JobTrack follows a client-server architecture.

1. **Frontend:** The React application provides the user interface and handles user interactions.
2. **API Communication:** Axios sends HTTP requests from the frontend to the backend.
3. **Backend:** Express.js handles API requests through routes and controllers.
4. **Database:** Mongoose manages communication between the backend and MongoDB Atlas.
5. **Response Handling:** The backend returns responses to the frontend, where the application updates the displayed information and provides user feedback.

### Application Workflow

```text
User
  |
  v
React Frontend
  |
  v
Axios API Requests
  |
  v
Express.js Backend
  |
  v
Routes and Controllers
  |
  v
Mongoose
  |
  v
MongoDB Atlas
  |
  v
API Response
  |
  v
React UI Update
```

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
├── screenshots/
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Shital-2005/JobTrack.git
cd JobTrack
```

### 2. Set Up the Backend

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your own MongoDB Atlas connection string. Use your own database username and password.

**Important:** Do not upload your `.env` file or database credentials to GitHub.

### 3. Start the Backend

Run:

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

### 4. Set Up the Frontend

Open another terminal and navigate to the client directory from the project root:

```bash
cd client
npm install
```

### 5. Start the Frontend

Run:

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

**Method:** POST

**Endpoint:** `/api/jobs`

**Request Body:**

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

Each job application contains the following fields:

| Field | Description |
|---|---|
| company | Company name (required) |
| position | Job position (required) |
| location | Job location |
| status | Current application status |
| applicationDate | Date of application |
| jobLink | Job posting URL |
| notes | Additional application notes |
| createdAt | Record creation timestamp |
| updatedAt | Record update timestamp |

Supported application statuses:

- Applied
- Interview
- Offered
- Rejected

## Testing and Verification

The application was manually tested to verify its major functionality and frontend-backend integration.

### Backend Testing

- Tested GET, POST, PUT, and DELETE API endpoints using Postman.
- Verified MongoDB connectivity.
- Tested application creation, retrieval, updating, and deletion.
- Checked API responses for successful operations and invalid requests.

### Frontend Testing

- Tested creating, viewing, updating, and deleting applications.
- Verified search and status filtering.
- Checked application status updates.
- Verified success notifications after creating, updating, and deleting applications.
- Checked frontend and backend communication.

### Production Build Verification

Executed the following command inside the client directory:

```bash
npm run build
```

The Vite production build completed successfully.

## AI Development Tool – Code0 Usage

**Tool Used:** Code0 VS Code Extension

**Extension Link:** https://marketplace.visualstudio.com/items?itemName=frigga.code0

Code0 was used during the development of JobTrack to assist with project understanding, code reviews, debugging, and improving application functionality.

The following development activities demonstrate how Code0 was used and how its suggestions were independently verified.

### Activity 1: Repository Exploration

**Task:** Understand the existing project structure and configuration.

**How Code0 Helped:**
- Assisted in exploring the existing project structure.
- Helped understand frontend and backend organization.
- Reviewed the existing files and configurations.

**Independent Verification:**
- Manually inspected the project folders and source files.
- Checked the frontend and backend configurations.

**Outcome:** Gained a better understanding of the application structure and its existing implementation.

### Activity 2: Backend Code Review

**Task:** Review the Express server and MongoDB integration.

**How Code0 Helped:**
- Assisted in reviewing Express server configuration.
- Examined MongoDB connection implementation.
- Reviewed environment variable handling, middleware, API routes, and error handling.

**Independent Verification:**
- Inspected backend source files.
- Tested GET, POST, PUT, and DELETE API endpoints using Postman.
- Verified database operations.

**Outcome:** Verified the backend API implementation and MongoDB integration through manual testing.

### Activity 3: Frontend Architecture Review

**Task:** Understand and review the React frontend implementation.

**How Code0 Helped:**
- Assisted in reviewing React components and page organization.
- Examined the API service layer and frontend-backend communication.
- Reviewed application management functionality.

**Independent Verification:**
- Inspected React components and service functions.
- Tested application creation, editing, deletion, searching, and filtering.

**Outcome:** Improved understanding of frontend component responsibilities and application workflows.

### Activity 4: User Feedback and Success Notifications

**Task:** Review and improve feedback messages after application operations.

**How Code0 Helped:**
- Assisted in reviewing success notifications and error feedback.
- Helped examine notification behaviour after creating, updating, and deleting applications.
- Supported debugging of the notification lifecycle issue.

**Independent Verification:**
- Tested the create, update, and delete operations through the frontend.
- Checked whether success notifications appeared correctly after each operation.
- Verified the corrected notification behaviour after closing the application form.

**Outcome:** Improved user feedback and verified that appropriate success messages appeared after successful application operations.

### Overall Code0 Experience

Code0 served as a development assistance tool throughout the project. It helped with understanding the codebase, reviewing implementation, identifying potential issues, and improving application behaviour.

I reviewed the suggestions provided by Code0 and independently verified the implementation through source-code inspection, Postman API testing, and frontend functional testing.

## Known Limitations

- The current application does not include user authentication or role-based access control.
- The application is intended for local development and has not been deployed as a production application.
- Application reminders and interview scheduling are not currently implemented.

## Future Enhancements

- User authentication and authorization.
- Application reminders and interview scheduling.
- Resume and document management.
- Advanced analytics and application insights.
- Deployment with a production database.

## Author

Developed as a full-stack MERN application project.

**Project:** JobTrack – Job Application Management System

**GitHub Repository:** https://github.com/Shital-2005/JobTrack