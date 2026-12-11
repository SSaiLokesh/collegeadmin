# CampusDesk — Student & Faculty Management

A lightweight full-stack CRUD project. The frontend uses plain HTML/CSS/JavaScript (no React build step), the backend uses Express, and MongoDB stores student and faculty records.

## Features
- Dashboard counts for total and active students/faculty
- Separate Mongoose schemas in `models/Student.js` and `models/Faculty.js`
- Create, list, view one, update, and delete APIs for both collections
- Search, department/status filtering, pagination support in API
- Required-field, enum, number, unique ID and email validation
- Responsive frontend and clear API error messages

## Requirements
- Node.js 18 or newer
- MongoDB Community Server running locally, or a MongoDB connection URI

## Run on Windows PowerShell
1. Extract the project ZIP and open PowerShell in the `campusdesk` folder.
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Create your environment file:
   ```powershell
   Copy-Item .env.example .env
   ```
4. Make sure MongoDB is running locally. The default URI is `mongodb://127.0.0.1:27017/campusdesk`.
5. Start the app:
   ```powershell
   npm start
   ```
6. Open **http://localhost:5000**.

For development with automatic server restart, use `npm run dev`.

## API endpoints
Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API health check |
| GET | `/dashboard` | Dashboard counts |
| POST | `/students` | Create student |
| GET | `/students` | List/search students |
| GET | `/students/:id` | Get one student |
| PUT | `/students/:id` | Update student |
| DELETE | `/students/:id` | Delete student |
| POST | `/faculty` | Create faculty |
| GET | `/faculty` | List/search faculty |
| GET | `/faculty/:id` | Get one faculty member |
| PUT | `/faculty/:id` | Update faculty |
| DELETE | `/faculty/:id` | Delete faculty |

List query parameters: `search`, `status`, `department`, `page`, `limit`.

### Example student JSON
```json
{
  "studentId": "STU001",
  "firstName": "Asha",
  "lastName": "Rao",
  "email": "asha@example.com",
  "phone": "9876543210",
  "department": "Computer Science",
  "course": "B.Tech CSE",
  "year": 2,
  "status": "Active"
}
```

### Example faculty JSON
```json
{
  "facultyId": "FAC001",
  "firstName": "Ravi",
  "lastName": "Kumar",
  "email": "ravi@example.com",
  "phone": "9876543211",
  "department": "Computer Science",
  "designation": "Assistant Professor",
  "experience": 5,
  "status": "Active"
}
```

## Notes
- No admin login is included, as requested for the first lightweight version. Do not expose this app publicly with real student data until authentication and authorization are added.
- MongoDB must be running before starting the app. The server intentionally exits with a clear error if it cannot connect.
- `npm install` downloads the three runtime packages; there is no frontend framework or separate frontend dependency tree.
"# collegeadmin" 
