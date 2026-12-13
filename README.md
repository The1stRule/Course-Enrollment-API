# Course Enrollment API

REST API for managing students, courses and course enrollments, built with Node.js and Express 5. Data is stored in JSON files.

## Features

- Full CRUD for students and courses
- Enroll students in courses and remove them, kept in sync on both sides
- Input validation with clear error messages
- Consistent JSON responses and correct HTTP status codes (200, 201, 204, 400, 404, 409, 500)
- Passwords are never returned in responses
- Ids are never reused after a delete
- Central error handling middleware

## Getting started

Requires Node.js 18 or newer.

```bash
git clone https://github.com/The1stRule/Course-Enrollment-API.git
cd Course-Enrollment-API
npm install
npm start
```

The server runs on `http://localhost:3000` (or the port set in `PORT`).
For development with auto-restart: `npm run dev`.

## Endpoints

### Students

| Method | Endpoint | Body | Description |
| --- | --- | --- | --- |
| GET | `/students` | | List all students |
| POST | `/students` | `{ fullname, email, password }` | Create a student |
| GET | `/students/:studentId` | | Get one student |
| PUT | `/students/:studentId` | `{ fullname, email }` | Update name and email |
| PATCH | `/students/:studentId/password` | `{ password }` | Change password |
| DELETE | `/students/:studentId` | | Delete a student |
| GET | `/students/:studentId/courses` | | Courses of a student |

### Courses

| Method | Endpoint | Body | Description |
| --- | --- | --- | --- |
| GET | `/courses` | | List all courses |
| POST | `/courses` | `{ courseName, creditCount }` | Create a course |
| GET | `/courses/:courseId` | | Get one course |
| DELETE | `/courses/:courseId` | | Delete a course |
| GET | `/courses/:courseId/students` | | Students in a course |
| PUT | `/courses/:courseId/students/:studentId` | | Enroll a student |
| DELETE | `/courses/:courseId/students/:studentId` | | Remove a student from a course |

## Example

```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"fullname": "Magnus Carlsen", "email": "magnus@example.com", "password": "test123"}'
```

Response `201 Created`:

```json
{
    "status": "Success",
    "data": {
        "fullname": "Magnus Carlsen",
        "email": "magnus@example.com",
        "courses": [],
        "studentId": 1002
    }
}
```

Errors use the same shape:

```json
{ "status": "Failed", "message": "Student with this email already exists" }
```

## Project structure

```
app.js          entry point, routes and error handler
routers/        route definitions
controllers/    request handlers
utils/          data access, validation, error helper
data/           JSON storage
```

## Roadmap

- Hash passwords with bcrypt
- Move storage from JSON files to MongoDB
- Add tests
