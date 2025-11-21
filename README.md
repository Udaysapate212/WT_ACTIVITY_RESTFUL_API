# Employee Record Management API

A comprehensive RESTful API built with Express.js and MongoDB for managing employee records with full CRUD operations.

## Features

- Complete CRUD operations (Create, Read, Update, Delete)
- MongoDB integration with Mongoose ORM
- Input validation and error handling
- Query filtering and sorting
- Clean code architecture with MVC pattern
- Industry-standard best practices
- Comprehensive API documentation

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM (Object Data Modeling)
- **express-validator** - Input validation
- **dotenv** - Environment configuration
- **cors** - Cross-origin resource sharing

## Project Structure

```
employee-management-api/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   └── employeeController.js # Business logic
│   ├── models/
│   │   └── Employee.js           # Mongoose schema
│   ├── routes/
│   │   └── employeeRoutes.js     # API routes
│   ├── middleware/
│   │   └── validators.js         # Input validation
│   └── server.js                 # Entry point
├── .env                          # Environment variables
├── .env.example                  # Environment template
├── .gitignore
├── package.json
└── README.md
```

## Installation

1. **Clone or create the project directory**

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Update MongoDB connection string if needed

4. **Start MongoDB**
   - For local MongoDB: Ensure MongoDB is running
   - For MongoDB Atlas: Update `MONGODB_URI` in `.env` with your Atlas connection string

5. **Run the application**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Base URL
```
http://localhost:3000/api/employees
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/:id` | Get employee by ID |
| POST | `/api/employees` | Create new employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |

## Employee Schema

```json
{
  "employeeId": "EMP0001",
  "name": "John Doe",
  "position": "Software Engineer",
  "experience": "Mid-Level",
  "salary": 75000,
  "totalYearsOfExperience": 5
}
```

### Field Validations

- **employeeId**: Required, unique, format: EMP0001-EMP9999
- **name**: Required, 2-100 characters
- **position**: Required, must be one of predefined positions
- **experience**: Required, one of: Junior, Mid-Level, Senior, Lead, Principal
- **salary**: Required, number between 0 and 10,000,000
- **totalYearsOfExperience**: Required, number between 0 and 50

## Testing with Postman

### 1. Create Employee (POST)
```
POST http://localhost:3000/api/employees
Content-Type: application/json

{
  "employeeId": "EMP0001",
  "name": "John Doe",
  "position": "Software Engineer",
  "experience": "Mid-Level",
  "salary": 75000,
  "totalYearsOfExperience": 5
}
```

### 2. Get All Employees (GET)
```
GET http://localhost:3000/api/employees
```

**With filters:**
```
GET http://localhost:3000/api/employees?position=Software Engineer&minSalary=50000&sort=-salary
```

### 3. Get Single Employee (GET)
```
GET http://localhost:3000/api/employees/{employee_id}
```

### 4. Update Employee (PUT)
```
PUT http://localhost:3000/api/employees/{employee_id}
Content-Type: application/json

{
  "salary": 85000,
  "experience": "Senior"
}
```

### 5. Delete Employee (DELETE)
```
DELETE http://localhost:3000/api/employees/{employee_id}
```

## Query Parameters

### Filtering
- `position` - Filter by position
- `experience` - Filter by experience level
- `minSalary` - Filter by minimum salary
- `maxSalary` - Filter by maximum salary

### Sorting
- `sort` - Sort by field(s), use `-` for descending
  - Example: `sort=salary` (ascending)
  - Example: `sort=-salary` (descending)
  - Example: `sort=position,-salary` (multiple fields)

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Employee created successfully",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [ ... ]
}
```

## Best Practices Implemented

1. **MVC Architecture** - Separation of concerns
2. **Input Validation** - Using express-validator
3. **Error Handling** - Comprehensive error responses
4. **Environment Variables** - Secure configuration
5. **Code Documentation** - Clear comments and JSDoc
6. **RESTful Design** - Standard HTTP methods and status codes
7. **Database Indexing** - Optimized queries
8. **Schema Validation** - Mongoose validators
9. **CORS Support** - Cross-origin requests
10. **Request Logging** - Track API usage

## MongoDB Atlas Setup (Optional)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create database user
4. Whitelist your IP address
5. Get connection string
6. Update `.env` file:
```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/employee_management?retryWrites=true&w=majority
```

## Development Tips

- Use Postman Collections to save and organize requests
- Test error cases (invalid data, missing fields)
- Monitor MongoDB Compass for database visualization
- Check server logs for debugging
- Use nodemon for auto-reload during development

