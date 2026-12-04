
# UniPortal - Mini University Management System

A responsive, interactive mini university management application built entirely with vanilla HTML5, CSS3, and JavaScript.

UniPortal provides a student-focused academic portal for discovering courses, managing enrollment, monitoring academic performance, viewing timetables, and accessing university announcements.

## Project Overview

UniPortal demonstrates how a lightweight front-end application can deliver practical university management functionality without external frameworks, libraries, backend services, or build tools.

### Repository

`mini-university-management-system`

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure and semantic markup |
| CSS3 | Responsive interface and styling |
| JavaScript ES6+ | Application logic and interactivity |
| LocalStorage | Browser-based data persistence |
| Git | Version control |
| GitHub | Source code hosting |

## Features

### 1. Student Dashboard
- Personalized student welcome section.
- Overview of registered courses.
- Total registered credit hours.
- Current GPA calculation.
- Unread announcement count.
- Overview of registered courses.
- Upcoming scheduled classes.
- Latest university announcements.

### 2. Course Catalog
- Dynamic course listing.
- Search by course name.
- Search by course code.
- Search by department.
- Search by instructor.
- Filter by academic department.
- Filter by academic year.
- Course credit information.
- Enrollment status indicators.

### 3. Student Enrollment
- Register for available courses.
- Drop registered courses.
- Prevent duplicate enrollment.
- Enforce a maximum of 21 credit hours.
- Prevent overlapping class schedules.
- Automatically update registered credits.
- Persist enrollment information.

### 4. Timetable Management
- Automatically generated timetable.
- Monday to Friday schedule.
- Class start and end times.
- Classroom information.
- Instructor details.
- Automatically updates when courses are added or dropped.

### 5. GPA and Credit Tracker
- Record academic grades.
- Support an A to F grading scale.
- Calculate credit-weighted GPA.
- Track completed credits.
- Display recorded grade points.
- Persist grade records.

### GPA Calculation

The application uses a 4.0 grading scale.

GPA = Sum of (Grade Point × Course Credits) / Sum of Graded Course Credits

Only courses with recorded grades contribute to GPA.

### 6. University Announcements
- Academic announcements.
- General university updates.
- University events.
- Publication dates.
- Mark announcements as read.
- Unread announcement counter.

### 7. Data Persistence

The application uses browser LocalStorage to save:

- Enrolled course IDs.
- Student grade records.
- Announcement read status.

Storage key:

`uniportal_student_data`

Your information remains available after refreshing or reopening the application in the same browser profile.

## Project Structure

```text
mini-university-management-system/
│
├── index.html
│
├── css/
│   └── styles.css
│
├── js/
│   ├── data.js
│   └── app.js
│
├── assets/
│   └── .gitkeep
│
├── README.md
└── .gitignore
```

## Installation and Setup

### Requirements

- Visual Studio Code
- Google Chrome, Firefox, Edge, or another modern browser
- Git
- GitHub account

No Node.js, npm, React, or build tools are required.

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/mini-university-management-system.git
```

### Step 2: Open the Project

```bash
cd mini-university-management-system
code .
```

Alternatively, open the project folder directly in Visual Studio Code.

### Step 3: Run the Application

Open `index.html` in your browser.

You can also use the VS Code Live Server extension for local development.

The application does not require a backend server.

## How to Use

1. Open the dashboard.
2. Navigate to Course Catalog.
3. Search for a course or filter by department.
4. Select Enroll Now.
5. Open My Enrollment to review registered courses.
6. Open Timetable to see your weekly schedule.
7. Open GPA & Credits to record grades.
8. Open Announcements to review university updates.
9. Refresh the browser to verify that your information persists.

## Customization

### Change Student Information

Open:

`js/app.js`

Update:

```javascript
const CONFIG = {
    storageKey: "uniportal_student_data",
    studentName: "Your Full Name",
    studentId: "YOUR-STUDENT-ID",
    semester: "Semester 1",
    academicYear: "2026/2027",
    maximumCredits: 21
};
```

### Add New Courses

Open:

`js/data.js`

Add a course object inside the `courses` array.

Example:

```javascript
{
    id: "CS501",
    code: "CS501",
    name: "Machine Learning",
    department: "Computer Science",
    level: 400,
    credits: 4,
    instructor: "Dr. Example",
    description: "Introduction to machine learning and predictive modelling.",
    day: "Thursday",
    start: "13:00",
    end: "15:00",
    venue: "AI Laboratory"
}
```

### Add New Departments

Add the department name to:

```javascript
departments: [
    "Computer Science",
    "Information Technology",
    "Business Administration",
    "Engineering",
    "Economics",
    "Mathematics",
    "Cybersecurity"
]
```

### Change Credit Limits

Update:

```javascript
maximumCredits: 21
```

### Change the Grading System

Modify the `GRADE_POINTS` object in `js/app.js`.

## Testing Checklist

- [ ] Dashboard loads correctly.
- [ ] Navigation works across all sections.
- [ ] Course search returns matching results.
- [ ] Department filtering works.
- [ ] Academic level filtering works.
- [ ] Students can enroll in courses.
- [ ] Duplicate enrollment is prevented.
- [ ] Credit limits are enforced.
- [ ] Timetable conflicts are prevented.
- [ ] Students can drop courses.
- [ ] Enrollment totals update automatically.
- [ ] Timetable updates dynamically.
- [ ] GPA calculation works.
- [ ] Grade records persist after refreshing.
- [ ] Announcements can be marked as read.
- [ ] LocalStorage retains student information.
- [ ] Mobile layout works correctly.

## Current Architecture and Limitations

This is a front-end demonstration application.

It does not currently provide:

- Server-side authentication.
- University administrator accounts.
- Real student databases.
- Backend APIs.
- Secure multi-user data isolation.
- Payment processing.
- Official university registration.
- Server-side academic record validation.

Student data is stored locally in the browser and should not be treated as official academic records.

## Future Enhancements

Potential improvements include:

1. Backend API integration using Python FastAPI.
2. Database integration using PostgreSQL or MySQL.
3. Secure authentication and role-based access control.
4. Administrator dashboard.
5. Lecturer and faculty management.
6. Course capacity and waitlist management.
7. Student fee and payment management.
8. Transcript generation.
9. PDF examination results.
10. Email and notification integration.

## License

This project is available under the MIT License.

You are free to use, modify, and extend it for learning and development purposes.

---

**UniPortal - One platform. Every course. Complete academic visibility.**
