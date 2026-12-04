
/* =========================================
   UNIPORTAL - UNIVERSITY DATA
========================================= */

const UNIVERSITY_DATA = {

    departments: [
        "Computer Science",
        "Information Technology",
        "Business Administration",
        "Engineering",
        "Economics",
        "Mathematics"
    ],

    courses: [
        {
            id: "CS101",
            code: "CS101",
            name: "Introduction to Programming",
            department: "Computer Science",
            level: 100,
            credits: 3,
            instructor: "Dr. James Mwangi",
            description: "Learn programming fundamentals, algorithms, variables, functions and problem-solving using Python.",
            day: "Monday",
            start: "08:00",
            end: "10:00",
            venue: "Lab 01"
        },
        {
            id: "CS102",
            code: "CS102",
            name: "Computer Systems",
            department: "Computer Science",
            level: 100,
            credits: 3,
            instructor: "Prof. Mary Wanjiku",
            description: "Explore computer architecture, operating systems, hardware and fundamental computing concepts.",
            day: "Tuesday",
            start: "10:00",
            end: "12:00",
            venue: "Room A12"
        },
        {
            id: "IT201",
            code: "IT201",
            name: "Database Management",
            department: "Information Technology",
            level: 200,
            credits: 3,
            instructor: "Mr. Peter Otieno",
            description: "Study relational databases, SQL queries, database design and data management.",
            day: "Wednesday",
            start: "08:00",
            end: "10:00",
            venue: "Lab 02"
        },
        {
            id: "IT202",
            code: "IT202",
            name: "Web Application Development",
            department: "Information Technology",
            level: 200,
            credits: 4,
            instructor: "Ms. Grace Njeri",
            description: "Build modern interactive web applications using HTML, CSS, JavaScript and web technologies.",
            day: "Thursday",
            start: "10:00",
            end: "12:00",
            venue: "Computer Lab 03"
        },
        {
            id: "CS301",
            code: "CS301",
            name: "Data Structures and Algorithms",
            department: "Computer Science",
            level: 300,
            credits: 4,
            instructor: "Dr. John Kamau",
            description: "Explore algorithms, sorting, searching, linked lists, trees, graphs and computational efficiency.",
            day: "Monday",
            start: "10:00",
            end: "12:00",
            venue: "Room B10"
        },
        {
            id: "CS302",
            code: "CS302",
            name: "Artificial Intelligence",
            department: "Computer Science",
            level: 300,
            credits: 4,
            instructor: "Dr. David Kimani",
            description: "An introduction to artificial intelligence, intelligent agents, machine learning and AI applications.",
            day: "Wednesday",
            start: "13:00",
            end: "15:00",
            venue: "AI Laboratory"
        },
        {
            id: "BA101",
            code: "BA101",
            name: "Principles of Management",
            department: "Business Administration",
            level: 100,
            credits: 3,
            instructor: "Ms. Alice Achieng",
            description: "Understand business organization, management principles, leadership and decision-making.",
            day: "Friday",
            start: "08:00",
            end: "10:00",
            venue: "Room C04"
        },
        {
            id: "BA201",
            code: "BA201",
            name: "Business Communication",
            department: "Business Administration",
            level: 200,
            credits: 3,
            instructor: "Mr. Brian Kiptoo",
            description: "Develop professional communication, presentation, writing and workplace collaboration skills.",
            day: "Tuesday",
            start: "13:00",
            end: "15:00",
            venue: "Room C06"
        },
        {
            id: "EN201",
            code: "EN201",
            name: "Engineering Mathematics",
            department: "Engineering",
            level: 200,
            credits: 4,
            instructor: "Prof. Samuel Maina",
            description: "Apply mathematical concepts, calculus, differential equations and numerical methods to engineering.",
            day: "Thursday",
            start: "08:00",
            end: "10:00",
            venue: "Engineering Block"
        },
        {
            id: "EC301",
            code: "EC301",
            name: "Microeconomics",
            department: "Economics",
            level: 300,
            credits: 3,
            instructor: "Dr. Faith Wambui",
            description: "Study consumer behaviour, supply, demand, markets and economic decision-making.",
            day: "Friday",
            start: "10:00",
            end: "12:00",
            venue: "Room D02"
        },
        {
            id: "MA101",
            code: "MA101",
            name: "Calculus I",
            department: "Mathematics",
            level: 100,
            credits: 4,
            instructor: "Dr. Michael Kariuki",
            description: "Learn limits, differentiation, integration and their mathematical applications.",
            day: "Monday",
            start: "13:00",
            end: "15:00",
            venue: "Room M01"
        },
        {
            id: "IT401",
            code: "IT401",
            name: "Cloud Computing",
            department: "Information Technology",
            level: 400,
            credits: 4,
            instructor: "Mr. Eric Kamau",
            description: "Explore cloud infrastructure, deployment, virtualization, cloud architecture and distributed services.",
            day: "Friday",
            start: "13:00",
            end: "15:00",
            venue: "Cloud Computing Lab"
        },
        {
            id: "CS401",
            code: "CS401",
            name: "Software Engineering",
            department: "Computer Science",
            level: 400,
            credits: 4,
            instructor: "Prof. Anne Muthoni",
            description: "Study software architecture, development methodologies, testing, documentation and project management.",
            day: "Tuesday",
            start: "08:00",
            end: "10:00",
            venue: "Room B12"
        },
        {
            id: "EN301",
            code: "EN301",
            name: "Electrical Circuit Analysis",
            department: "Engineering",
            level: 300,
            credits: 3,
            instructor: "Dr. Robert Ouma",
            description: "Understand electrical circuits, network analysis, circuit laws and electrical system fundamentals.",
            day: "Wednesday",
            start: "10:00",
            end: "12:00",
            venue: "Engineering Lab 2"
        }
    ],

    announcements: [
        {
            id: "ANN001",
            title: "Semester Registration Now Open",
            category: "Academic",
            date: "2026-12-01",
            description: "Students can now register for available semester courses through the student portal. Ensure that you complete registration before the published university deadline."
        },
        {
            id: "ANN002",
            title: "Library Operating Hours",
            category: "General",
            date: "2026-12-02",
            description: "The university library is available Monday to Friday from 8:00 AM to 8:00 PM and on Saturdays from 9:00 AM to 4:00 PM."
        },
        {
            id: "ANN003",
            title: "Technology Innovation Week",
            category: "Events",
            date: "2026-12-03",
            description: "Join students, developers and technology professionals for workshops, demonstrations and discussions about emerging technologies."
        },
        {
            id: "ANN004",
            title: "Academic Advising Sessions",
            category: "Academic",
            date: "2026-12-04",
            description: "Academic advisors are available to help students plan their course selections and review their academic progress."
        },
        {
            id: "ANN005",
            title: "Student Portal Support",
            category: "General",
            date: "2026-12-04",
            description: "Students experiencing technical difficulties can contact the university IT support team for assistance."
        }
    ]

};
