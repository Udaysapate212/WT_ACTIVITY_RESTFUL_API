# Postman Testing Guide

## Setup

1. Open Postman
2. Create a new Collection named "Employee Management API"
3. Set base URL variable: `{{base_url}}` = `http://localhost:3000`

## Test Cases

### 1. CREATE Employee (POST)

**Endpoint:** `POST {{base_url}}/api/employees`

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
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

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Employee created successfully",
  "data": {
    "employeeId": "EMP0001",
    "name": "John Doe",
    "position": "Software Engineer",
    "experience": "Mid-Level",
    "salary": 75000,
    "totalYearsOfExperience": 5,
    "_id": "...",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

### 2. GET All Employees

**Endpoint:** `GET {{base_url}}/api/employees`

**Expected Response (200):**
```json
{
  "success": true,
  "count": 1,
  "data": [...]
}
```

### 3. GET Single Employee

**Endpoint:** `GET {{base_url}}/api/employees/{employee_id}`

Replace `{employee_id}` with actual MongoDB _id

### 4. UPDATE Employee (PUT)

**Endpoint:** `PUT {{base_url}}/api/employees/{employee_id}`

**Body:**
```json
{
  "salary": 85000,
  "experience": "Senior"
}
```

### 5. DELETE Employee

**Endpoint:** `DELETE {{base_url}}/api/employees/{employee_id}`

## Additional Test Cases

### Filter by Position
```
GET {{base_url}}/api/employees?position=Software Engineer
```

### Filter by Salary Range
```
GET {{base_url}}/api/employees?minSalary=50000&maxSalary=100000
```

### Sort by Salary (Descending)
```
GET {{base_url}}/api/employees?sort=-salary
```

### Validation Error Test
```json
POST {{base_url}}/api/employees
{
  "employeeId": "INVALID",
  "name": "A"
}
```
