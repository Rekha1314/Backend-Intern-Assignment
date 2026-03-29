Backend Developer (Intern) – Assignment Reference Guide
🔧 1. Suggested Tech Stack
Backend
Language: JavaScript / Python
Framework: Express.js / Django REST Framework / FastAPI
Authentication: JSON Web Token
Password Hashing: bcrypt
Database
PostgreSQL / MongoDB / MySQL
Frontend
React / Next.js
API Testing & Docs
Postman
Swagger

🧱 2. Project Structure (Recommended)
project-root/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── models/
│   ├── config/
│   ├── utils/
│   └── app.js
│
├── frontend/
│   ├── components/
│   ├── pages/
│   └── services/
│
├── README.md
└── .env

🔐 3. Authentication Flow (JWT)
User registers → password hashed using bcrypt
User logs in → server verifies credentials
Server returns JWT token
Token sent in headers:

 Authorization: Bearer <token>


Middleware verifies token for protected routes

👥 4. Role-Based Access Control
Example roles:
user → basic access
admin → full access
Middleware Example Logic:
Check JWT
Extract role
Allow / deny access

🔄 5. CRUD APIs (Example: Tasks)
Endpoints:
POST /api/v1/tasks → Create task
GET /api/v1/tasks → Get all tasks
GET /api/v1/tasks/:id → Get single task
PUT /api/v1/tasks/:id → Update task
DELETE /api/v1/tasks/:id → Delete task

📦 6. API Best Practices
Use proper HTTP status codes:
200 → Success
201 → Created
400 → Bad Request
401 → Unauthorized
403 → Forbidden
500 → Server Error
Version APIs:

 /api/v1/


Validation:
Use libraries like Joi / Pydantic
Validate request body & params

🖥️ 7. Frontend Requirements
Simple UI with:
Register page
Login page
Dashboard (protected route)
CRUD operations UI
API Integration Example:
fetch('/api/v1/tasks', {
 headers: {
   Authorization: `Bearer ${token}`
 }
})

🔒 8. Security Practices
Password hashing (bcrypt)
JWT expiration (e.g., 1h)
Input validation & sanitization
Avoid storing sensitive data in frontend

⚙️ 9. Scalability Concepts (Mention in README)
Candidates should briefly explain:
Horizontal scaling (multiple servers)
Load balancing
Microservices architecture
Caching using Redis
Database indexing

📘 10. API Documentation
Use:
Swagger UI OR
Postman Collection
Include:
Endpoint details
Request/response examples
Authentication method

📄 11. README.md Template
Candidates should include:
# Project Name

## Setup Instructions
## Tech Stack
## API Endpoints
## Authentication Flow
## Database Schema
## Frontend Setup
## Scalability Notes

🚀 12. Bonus (Optional but Valuable)
Docker setup
Logging (Winston / Morgan)
Rate limiting
Unit testing

✅ 13. Sample GitHub References
Candidates can refer to:
Full-stack boilerplate projects
MERN stack CRUD apps
JWT auth examples 
