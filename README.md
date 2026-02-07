# Task Management API

## Overview

This project is a simple Task Management REST API built using Node.js and Express.js.  
It allows users to create, read, update, delete, and filter tasks.  
The application uses in-memory storage and is designed for learning backend concepts such as routing, middleware, validation, and REST API design.

---

## Setup Instructions

### Prerequisites
- Node.js (version 18 or higher)
- npm

### Steps to Run

1. Clone the repository
   git clone <repository-url>

2. Navigate to the project directory
   cd task-manager

3. Install dependencies
   npm install

4. Start the server
   npm run dev

The server will start on:
http://localhost:3000

---

## Base API URL

http://localhost:3000/api/v1/tasks

---

## API Documentation

### Create Task

POST /api/v1/tasks

Request Body:
{
  "title": "Task title",
  "description": "Task description",
  "completed": false,
  "priority": "low"
}

Response:
Status: 201
{
  "success": true,
  "message": "Task created successfully",
  "data": { ... }
}

---

### Get All Tasks

GET /api/v1/tasks

Response:
Status: 200
{
  "success": true,
  "count": number,
  "data": [ ... ]
}

---

### Filter Tasks by Completion Status

GET /api/v1/tasks?completed=true  
GET /api/v1/tasks?completed=false  

Error:
Status: 400 if completed is not true or false

---

### Get Task by ID

GET /api/v1/tasks/:id

Response:
Status: 200
{
  "success": true,
  "data": { ... }
}

Error:
Status: 404
{
  "success": false,
  "message": "Task not found"
}

---

### Update Task

PUT /api/v1/tasks/:id

Request Body:
{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true,
  "priority": "high"
}

Response:
Status: 200

Errors:
- 400 for invalid data
- 404 if task not found

---

### Delete Task

DELETE /api/v1/tasks/:id

Response:
Status: 200

Error:
Status: 404 if task not found

---

### Get Tasks by Priority

GET /api/v1/tasks/priority/:level

Valid values:
- low
- medium
- high

Error:
Status: 400 for invalid priority

---

## Testing the API

The API can be tested using:
- Postman
- Thunder Client
- curl

Example:
 http://localhost:3000/api/v1/tasks

---

**[Task manager](collection/35577259-713a3b6d-0d69-4e0f-9bdd-52c24e0224e6)** collection. Here's the complete structure:

## Collection Overview
- **Name**: Task manager
- **Collection ID**: 35577259-713a3b6d-0d69-4e0f-9bdd-52c24e0224e6
- **No folders** - all requests are at the root level
- **No collection-level auth or scripts**

## Requests (in order):

1. **[get All tasks](request/35577259-28f1ab31-3935-4bf4-abe2-7c52da0adac0)**
   - Method: GET
   - URL: `{{baseURL}}/api/v1/tasks`

2. **[create task](request/35577259-6f372d27-2858-403c-849a-19f095538310)**
   - Method: POST
   - URL: `{{baseURL}}/api/v1/tasks?completed=true`

3. **[get completed tasks](request/35577259-f6630e6b-6882-4b1d-b554-2af07eff9a94)**
   - Method: GET
   - URL: `{{baseURL}}/api/v1/tasks/?completed=true`

4. **[update task](request/35577259-7b2ed5a9-ea8e-4be9-b711-09e5bfcc8754)**
   - Method: PUT
   - URL: `{{baseURL}}/api/v1/tasks/1770248740462`

5. **[delete task](request/35577259-21179ea6-fe89-4bf3-a8fc-82067d8deeb1)**
   - Method: DELETE
   - URL: `{{baseURL}}/api/v1/tasks/1770248740462`

All requests use the `{{baseURL}}` variable. The collection covers the basic CRUD operations for a task management API. Would you like me to generate comprehensive tests for these requests?

## Notes
- something wrong with test cases the app is working in all the tests manually but test 
  cases not working
- Data is stored in memory and resets on server restart
- No database is used
- No authentication is implemented
- Project is intended for learning purposes
