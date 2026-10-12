# ERP MongoDB Models

Mongoose data models converted from the supplied ERP ER diagram.

## Collections

- User
- Department
- StudentProfile
- TeacherProfile
- Course
- Enrollment
- Result
- Attendance
- FeeStructure
- FeePayment
- Timetable

## Notes

- Relationships use MongoDB `ObjectId` references.
- `timestamps: true` is enabled on all models.
- Useful compound/unique indexes are included.
- Course supports multiple teachers.
- Attendance is kept in a separate collection because it can grow quickly.
- Add authentication, validation, controllers, services, and route-level authorization separately.

## Usage

```js
const mongoose = require("mongoose");
const { User, StudentProfile, Course } = require("./models");
```

Make sure Mongoose is installed:

```bash
npm install mongoose
```
