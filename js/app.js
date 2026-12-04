
/* =========================================
   UNIPORTAL - APPLICATION ENGINE
   Vanilla JavaScript
========================================= */

"use strict";

/* =========================================
   1. APPLICATION CONFIGURATION
========================================= */

const CONFIG = {
    storageKey: "uniportal_student_data",
    studentName: "Stephen Nyarangi",
    studentId: "UNI2026001",
    semester: "Semester 1",
    academicYear: "2026/2027",
    maximumCredits: 21
};

const GRADE_POINTS = {
    "A": 4.0,
    "A-": 3.7,
    "B+": 3.3,
    "B": 3.0,
    "B-": 2.7,
    "C+": 2.3,
    "C": 2.0,
    "C-": 1.7,
    "D+": 1.3,
    "D": 1.0,
    "F": 0.0
};

const DAYS = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday"
];


/* =========================================
   2. DOM ELEMENT HELPERS
========================================= */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


/* =========================================
   3. APPLICATION STATE
========================================= */

function createDefaultState() {
    return {
        enrolledCourses: [],
        grades: {},
        announcementReads: [],
        student: {
            name: CONFIG.studentName,
            studentId: CONFIG.studentId
        }
    };
}

function loadState() {
    try {
        const saved = localStorage.getItem(CONFIG.storageKey);

        if (!saved) {
            return createDefaultState();
        }

        const parsed = JSON.parse(saved);

        if (
            !parsed ||
            typeof parsed !== "object" ||
            !Array.isArray(parsed.enrolledCourses) ||
            typeof parsed.grades !== "object" ||
            !parsed.grades ||
            typeof parsed.announcementReads !== "object" ||
            !Array.isArray(parsed.announcementReads)
        ) {
            throw new Error("Invalid saved application data.");
        }

        const validCourseIds = new Set(
            UNIVERSITY_DATA.courses.map(course => course.id)
        );

        const validGrades = Object.keys(GRADE_POINTS);

        const enrolledCourses = [
            ...new Set(parsed.enrolledCourses)
        ].filter(id => validCourseIds.has(id));

        const grades = {};

        Object.entries(parsed.grades).forEach(([id, grade]) => {
            if (
                validCourseIds.has(id) &&
                validGrades.includes(grade) &&
                enrolledCourses.includes(id)
            ) {
                grades[id] = grade;
            }
        });

        const validAnnouncementIds = new Set(
            UNIVERSITY_DATA.announcements.map(item => item.id)
        );

        return {
            enrolledCourses,
            grades,
            announcementReads: [
                ...new Set(parsed.announcementReads)
            ].filter(id => validAnnouncementIds.has(id)),
            student: {
                name: CONFIG.studentName,
                studentId: CONFIG.studentId
            }
        };

    } catch (error) {
        console.error("Unable to load saved data:", error);

        return createDefaultState();
    }
}

let state = loadState();

function saveState() {
    try {
        localStorage.setItem(
            CONFIG.storageKey,
            JSON.stringify(state)
        );

        return true;

    } catch (error) {
        console.error("Unable to save application data:", error);

        showToast(
            "Storage unavailable. Your changes may not persist."
        );

        return false;
    }
}


/* =========================================
   4. GENERAL HELPERS
========================================= */

function getCourseById(id) {
    return UNIVERSITY_DATA.courses.find(
        course => course.id === id
    );
}

function getEnrolledCourses() {
    return state.enrolledCourses
        .map(getCourseById)
        .filter(Boolean);
}

function getTotalCredits() {
    return getEnrolledCourses().reduce(
        (total, course) => total + course.credits,
        0
    );
}

function getCompletedCourses() {
    return getEnrolledCourses().filter(
        course => Boolean(state.grades[course.id])
    );
}

function getGPA() {
    const completedCourses = getCompletedCourses();

    if (completedCourses.length === 0) {
        return 0;
    }

    let totalPoints = 0;
    let totalCredits = 0;

    completedCourses.forEach(course => {
        const grade = state.grades[course.id];
        const points = GRADE_POINTS[grade];

        totalPoints += points * course.credits;
        totalCredits += course.credits;
    });

    if (totalCredits === 0) {
        return 0;
    }

    return totalPoints / totalCredits;
}

function formatDate(dateString) {
    const date = new Date(dateString + "T12:00:00");

    return date.toLocaleDateString("en-KE", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

function getInitials(name) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part.charAt(0).toUpperCase())
        .join("");
}

function isEnrolled(courseId) {
    return state.enrolledCourses.includes(courseId);
}

function showToast(message) {
    const toast = $("#toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timeout);

    showToast.timeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}


/* =========================================
   5. NAVIGATION SYSTEM
========================================= */

const PAGE_TITLES = {
    dashboard: "Dashboard Overview",
    courses: "Course Catalog",
    enrollment: "My Enrollment",
    timetable: "My Timetable",
    academics: "GPA & Credit Tracker",
    announcements: "University Announcements"
};

function navigateTo(viewName) {
    const target = $("#" + viewName);

    if (!target || !PAGE_TITLES[viewName]) {
        return;
    }

    $$(".view").forEach(view => {
        view.classList.remove("active");
    });

    target.classList.add("active");

    $$(".nav-link").forEach(link => {
        const isActive = link.dataset.view === viewName;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    $("#pageTitle").textContent = PAGE_TITLES[viewName];

    $("#breadcrumbName").textContent =
        PAGE_TITLES[viewName];

    $("#sidebar").classList.remove("open");

    $("#mobileMenu").setAttribute("aria-expanded", "false");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (viewName === "courses") {
        renderCourses();
    }

    if (viewName === "enrollment") {
        renderEnrollment();
    }

    if (viewName === "timetable") {
        renderTimetable();
    }

    if (viewName === "academics") {
        renderAcademics();
    }

    if (viewName === "announcements") {
        renderAnnouncements();
    }
}

function initializeNavigation() {

    $$(".nav-link").forEach(button => {
        button.addEventListener("click", () => {
            navigateTo(button.dataset.view);
        });
    });

    $$("[data-navigate]").forEach(button => {
        button.addEventListener("click", () => {
            navigateTo(button.dataset.navigate);
        });
    });

    $("#mobileMenu").addEventListener("click", () => {
        const sidebar = $("#sidebar");

        const isOpen = sidebar.classList.toggle("open");

        $("#mobileMenu").setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });

    $("#notificationButton").addEventListener("click", () => {
        navigateTo("announcements");
    });
}


/* =========================================
   6. STUDENT PROFILE
========================================= */

function renderProfile() {
    const name = state.student.name;

    $("#profileName").textContent = name;

    $("#welcomeName").textContent =
        name.split(/\s+/)[0];

    $(".avatar").textContent = getInitials(name);

    $("#currentYear").textContent =
        new Date().getFullYear();
}


/* =========================================
   7. COURSE FILTER INITIALIZATION
========================================= */

function initializeCourseFilters() {
    const departmentFilter = $("#departmentFilter");

    UNIVERSITY_DATA.departments.forEach(department => {

        const option = document.createElement("option");

        option.value = department;
        option.textContent = department;

        departmentFilter.appendChild(option);
    });

    $("#courseSearch").addEventListener("input", renderCourses);

    $("#departmentFilter").addEventListener(
        "change",
        renderCourses
    );

    $("#levelFilter").addEventListener(
        "change",
        renderCourses
    );
}


/* =========================================
   8. COURSE CATALOG
========================================= */

function renderCourses() {

    const grid = $("#courseGrid");

    if (!grid) return;

    const searchTerm = $("#courseSearch")
        .value.trim().toLowerCase();

    const selectedDepartment =
        $("#departmentFilter").value;

    const selectedLevel =
        $("#levelFilter").value;

    const filteredCourses = UNIVERSITY_DATA.courses.filter(
        course => {

            const matchesSearch =
                course.name.toLowerCase().includes(searchTerm) ||
                course.code.toLowerCase().includes(searchTerm) ||
                course.department.toLowerCase().includes(searchTerm) ||
                course.instructor.toLowerCase().includes(searchTerm);

            const matchesDepartment =
                selectedDepartment === "all" ||
                course.department === selectedDepartment;

            const matchesLevel =
                selectedLevel === "all" ||
                String(course.level) === selectedLevel;

            return (
                matchesSearch &&
                matchesDepartment &&
                matchesLevel
            );
        }
    );

    $("#courseResultCount").textContent =
        `${filteredCourses.length} courses found`;

    $("#catalogEnrollmentCount").textContent =
        `${state.enrolledCourses.length} enrolled`;

    if (filteredCourses.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column:1/-1">
                <div>⌕</div>
                <h3>No courses found</h3>
                <p>Try changing your search or filters.</p>
            </div>
        `;

        return;
    }

    grid.innerHTML = filteredCourses.map(course => {

        const enrolled = isEnrolled(course.id);

        return `
            <article class="catalog-card">

                <div class="catalog-card-top">
                    <span class="course-code">
                        ${escapeHTML(course.code)}
                    </span>

                    <span class="level-tag">
                        Year ${course.level / 100}
                    </span>
                </div>

                <h3>${escapeHTML(course.name)}</h3>

                <p class="catalog-department">
                    ${escapeHTML(course.department)}
                </p>

                <p class="catalog-description">
                    ${escapeHTML(course.description)}
                </p>

                <div class="catalog-meta">
                    <span>◈ ${course.credits} Credits</span>
                    <span>◷ ${escapeHTML(course.day)}</span>
                </div>

                <button
                    class="enroll-button ${enrolled ? "enrolled" : ""}"
                    data-enroll="${escapeHTML(course.id)}"
                    ${enrolled ? "disabled" : ""}
                >
                    ${enrolled ? "✓ Already Enrolled" : "+ Enroll Now"}
                </button>

            </article>
        `;

    }).join("");
}


/* =========================================
   9. TIMETABLE CONFLICT DETECTION
========================================= */

function hasScheduleConflict(newCourse) {

    const existingCourses = getEnrolledCourses();

    const newStart = timeToMinutes(newCourse.start);
    const newEnd = timeToMinutes(newCourse.end);

    return existingCourses.some(existing => {

        if (existing.day !== newCourse.day) {
            return false;
        }

        const existingStart = timeToMinutes(existing.start);
        const existingEnd = timeToMinutes(existing.end);

        return (
            newStart < existingEnd &&
            newEnd > existingStart
        );
    });
}

function timeToMinutes(time) {
    const [hours, minutes] = time.split(":").map(Number);

    return hours * 60 + minutes;
}


/* =========================================
   10. COURSE ENROLLMENT
========================================= */

function enrollCourse(courseId) {

    const course = getCourseById(courseId);

    if (!course) {
        showToast("Course not found.");
        return;
    }

    if (isEnrolled(courseId)) {
        showToast("You are already enrolled in this course.");
        return;
    }

    const currentCredits = getTotalCredits();

    if (
        currentCredits + course.credits >
        CONFIG.maximumCredits
    ) {
        showToast(
            `Credit limit exceeded. Maximum is ${CONFIG.maximumCredits} credits.`
        );

        return;
    }

    if (hasScheduleConflict(course)) {
        showToast(
            `Schedule conflict: ${course.code} overlaps with another course.`
        );

        return;
    }

    state.enrolledCourses.push(courseId);

    saveState();

    refreshApplication();

    showToast(
        `${course.code} successfully enrolled!`
    );
}

function dropCourse(courseId) {

    if (!isEnrolled(courseId)) {
        showToast("This course is not enrolled.");
        return;
    }

    const course = getCourseById(courseId);

    const confirmed = window.confirm(
        `Are you sure you want to drop ${course.code} - ${course.name}?`
    );

    if (!confirmed) {
        return;
    }

    state.enrolledCourses =
        state.enrolledCourses.filter(id => id !== courseId);

    // Remove the grade associated with the dropped course.
    delete state.grades[courseId];

    saveState();

    refreshApplication();

    showToast(`${course.code} successfully dropped.`);
}


/* =========================================
   11. ENROLLMENT TABLE
========================================= */

function renderEnrollment() {

    const courses = getEnrolledCourses();

    const totalCredits = getTotalCredits();

    $("#enrolledCount").textContent = courses.length;

    $("#enrolledCredits").textContent = totalCredits;

    $("#remainingCredits").textContent =
        CONFIG.maximumCredits - totalCredits;

    const table = $("#enrollmentTable");

    const empty = $("#emptyEnrollment");

    if (courses.length === 0) {

        table.innerHTML = "";

        empty.classList.remove("hidden");

        return;
    }

    empty.classList.add("hidden");

    table.innerHTML = courses.map(course => `
        <tr>

            <td class="table-course">
                ${escapeHTML(course.name)}
                <small>${escapeHTML(course.code)}</small>
            </td>

            <td>${escapeHTML(course.department)}</td>

            <td>Year ${course.level / 100}</td>

            <td>${course.credits}</td>

            <td>
                <button
                    class="drop-button"
                    data-drop="${escapeHTML(course.id)}"
                >
                    Drop Course
                </button>
            </td>

        </tr>
    `).join("");
}


/* =========================================
   12. TIMETABLE GENERATION
========================================= */

function renderTimetable() {

    const container = $("#timetableContent");

    const courses = getEnrolledCourses();

    if (courses.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                <div>▦</div>
                <h3>Your timetable is empty</h3>
                <p>Enroll in courses to generate your weekly timetable.</p>

                <button class="primary-button" data-navigate="courses">
                    Browse Courses
                </button>
            </div>
        `;

        return;
    }

    container.innerHTML = DAYS.map(day => {

        const dayCourses = courses
            .filter(course => course.day === day)
            .sort((a, b) => a.start.localeCompare(b.start));

        if (dayCourses.length === 0) {
            return "";
        }

        return `
            <div class="timetable-day">

                <h4>${day}</h4>

                ${dayCourses.map(course => `
                    <div class="timetable-class">

                        <div class="timetable-class-time">
                            ${escapeHTML(course.start)}
                            – ${escapeHTML(course.end)}
                        </div>

                        <div>
                            <h5>${escapeHTML(course.name)}</h5>
                            <p>
                                ${escapeHTML(course.code)}
                                · ${escapeHTML(course.venue)}
                                · ${escapeHTML(course.instructor)}
                            </p>
                        </div>

                    </div>
                `).join("")}

            </div>
        `;

    }).join("");

    if (!container.innerHTML.trim()) {
        container.innerHTML = `
            <p class="timetable-empty">
                No scheduled classes found.
            </p>
        `;
    }
}


/* =========================================
   13. GPA & CREDIT TRACKER
========================================= */

function renderAcademics() {

    const courses = getEnrolledCourses();

    const completed = getCompletedCourses();

    const gpa = getGPA();

    const completedCredits = completed.reduce(
        (total, course) => total + course.credits,
        0
    );

    $("#gpaDisplay").textContent = gpa.toFixed(2);

    $("#completedCredits").textContent =
        completedCredits;

    $("#gradedCourses").textContent =
        completed.length;

    const table = $("#gradesTable");

    if (courses.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="4">
                    No enrolled courses available.
                </td>
            </tr>
        `;

        return;
    }

    const gradeOptions = [
        "A", "A-", "B+", "B", "B-", "C+",
        "C", "C-", "D+", "D", "F"
    ];

    table.innerHTML = courses.map(course => {

        const currentGrade = state.grades[course.id];

        const options = gradeOptions.map(grade => `
            <option
                value="${grade}"
                ${currentGrade === grade ? "selected" : ""}
            >
                ${grade}
            </option>
        `).join("");

        return `
            <tr>

                <td class="table-course">
                    ${escapeHTML(course.name)}
                    <small>${escapeHTML(course.code)}</small>
                </td>

                <td>${course.credits}</td>

                <td>
                    <select
                        class="grade-select"
                        data-grade="${escapeHTML(course.id)}"
                        aria-label="Grade for ${escapeHTML(course.code)}"
                    >
                        <option value="">Not graded</option>
                        ${options}
                    </select>
                </td>

                <td>
                    ${currentGrade
                        ? GRADE_POINTS[currentGrade].toFixed(1)
                        : "—"}
                </td>

            </tr>
        `;

    }).join("");
}

function updateGrade(courseId, grade) {

    if (!isEnrolled(courseId)) {
        showToast("Enroll in the course before recording a grade.");
        return;
    }

    if (grade === "") {
        delete state.grades[courseId];

        saveState();

        refreshApplication();

        showToast("Grade removed.");

        return;
    }

    if (!(grade in GRADE_POINTS)) {
        showToast("Invalid grade selected.");
        return;
    }

    state.grades[courseId] = grade;

    saveState();

    refreshApplication();

    showToast("Academic grade updated successfully.");
}


/* =========================================
   14. ANNOUNCEMENTS
========================================= */

function renderAnnouncements() {

    const container = $("#announcementGrid");

    const announcements = UNIVERSITY_DATA.announcements;

    container.innerHTML = announcements.map(item => {

        const isRead = state.announcementReads.includes(item.id);

        return `
            <article class="announcement-card">

                <span class="announcement-tag">
                    ${escapeHTML(item.category)}
                </span>

                <h3>${escapeHTML(item.title)}</h3>

                <p>${escapeHTML(item.description)}</p>

                <span class="announcement-date">
                    Published: ${formatDate(item.date)}
                    ${isRead ? " · Read" : " · New"}
                </span>

                ${!isRead ? `
                    <button
                        class="text-button"
                        style="margin-top:12px"
                        data-read-announcement="${escapeHTML(item.id)}"
                    >
                        Mark as read
                    </button>
                ` : ""}

            </article>
        `;

    }).join("");
}

function markAnnouncementAsRead(id) {

    const exists = UNIVERSITY_DATA.announcements.some(
        item => item.id === id
    );

    if (!exists) return;

    if (!state.announcementReads.includes(id)) {
        state.announcementReads.push(id);
    }

    saveState();

    refreshApplication();

    showToast("Announcement marked as read.");
}


/* =========================================
   15. DASHBOARD RENDERING
========================================= */

function renderDashboard() {

    const courses = getEnrolledCourses();

    const totalCredits = getTotalCredits();

    const gpa = getGPA();

    const unreadCount = UNIVERSITY_DATA.announcements.filter(
        item => !state.announcementReads.includes(item.id)
    ).length;

    $("#statCourses").textContent = courses.length;

    $("#statCredits").textContent = totalCredits;

    $("#statGPA").textContent = gpa.toFixed(2);

    $("#statAnnouncements").textContent = unreadCount;

    $("#announcementBadge").textContent = unreadCount;

    $("#announcementBadge").classList.toggle(
        "hidden",
        unreadCount === 0
    );

    $("#dashboardCourses").innerHTML = courses.length
        ? courses.slice(0, 5).map(course => `
            <div class="course-row">

                <div class="course-row-info">

                    <div class="course-color">
                        ${escapeHTML(course.code.substring(0, 2))}
                    </div>

                    <div>
                        <h4>${escapeHTML(course.name)}</h4>
                        <p>
                            ${escapeHTML(course.code)}
                            · ${escapeHTML(course.department)}
                        </p>
                    </div>

                </div>

                <span class="course-credits">
                    ${course.credits} Credits
                </span>

            </div>
        `).join("")
        : `
            <div class="empty-state">
                <p>No courses registered yet.</p>
                <button class="text-button" data-navigate="courses">
                    Explore courses →
                </button>
            </div>
        `;

    const upcoming = courses
        .slice()
        .sort((a, b) => {
            const dayDifference =
                DAYS.indexOf(a.day) - DAYS.indexOf(b.day);

            return dayDifference || a.start.localeCompare(b.start);
        })
        .slice(0, 4);

    $("#upcomingClasses").innerHTML = upcoming.length
        ? upcoming.map(course => `
            <div class="upcoming-item">

                <div class="upcoming-time">
                    ${escapeHTML(course.day.substring(0, 3))}
                    <br>
                    ${escapeHTML(course.start)}
                </div>

                <div>
                    <h4>${escapeHTML(course.name)}</h4>
                    <p>${escapeHTML(course.venue)}</p>
                </div>

            </div>
        `).join("")
        : `
            <div class="empty-state">
                <p>No upcoming classes. Enroll in a course to get started.</p>
            </div>
        `;

    const latest = UNIVERSITY_DATA.announcements.slice(0, 3);

    $("#dashboardAnnouncements").innerHTML =
        latest.map(item => `
            <div class="preview-announcement">

                <h4>${escapeHTML(item.title)}</h4>

                <p>
                    ${escapeHTML(item.category)}
                    · ${formatDate(item.date)}
                </p>

            </div>
        `).join("");
}


/* =========================================
   16. GLOBAL EVENT DELEGATION
========================================= */

function initializeGlobalEvents() {

    document.addEventListener("click", event => {

        const enrollButton =
            event.target.closest("[data-enroll]");

        if (enrollButton) {
            enrollCourse(enrollButton.dataset.enroll);
            return;
        }

        const dropButton =
            event.target.closest("[data-drop]");

        if (dropButton) {
            dropCourse(dropButton.dataset.drop);
            return;
        }

        const readButton =
            event.target.closest("[data-read-announcement]");

        if (readButton) {
            markAnnouncementAsRead(
                readButton.dataset.readAnnouncement
            );

            return;
        }

        const navigateButton =
            event.target.closest("[data-navigate]");

        if (navigateButton) {
            navigateTo(navigateButton.dataset.navigate);
        }

    });

    document.addEventListener("change", event => {

        const gradeSelect =
            event.target.closest("[data-grade]");

        if (gradeSelect) {
            updateGrade(
                gradeSelect.dataset.grade,
                gradeSelect.value
            );
        }

    });

    // Close the mobile sidebar when clicking outside it.
    document.addEventListener("click", event => {

        const sidebar = $("#sidebar");

        const menuButton = $("#mobileMenu");

        const clickedInsideSidebar =
            sidebar.contains(event.target);

        const clickedMenu =
            menuButton.contains(event.target);

        if (
            sidebar.classList.contains("open") &&
            !clickedInsideSidebar &&
            !clickedMenu
        ) {
            sidebar.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );
        }

    });

}


/* =========================================
   17. APPLICATION REFRESH
========================================= */

function refreshApplication() {

    renderDashboard();

    renderCourses();

    renderEnrollment();

    renderTimetable();

    renderAcademics();

    renderAnnouncements();
}


/* =========================================
   18. APPLICATION INITIALIZATION
========================================= */

function initializeApplication() {

    renderProfile();

    initializeNavigation();

    initializeCourseFilters();

    initializeGlobalEvents();

    refreshApplication();

    console.log(
        "UniPortal initialized successfully."
    );

    console.log(
        `Student: ${state.student.name}`
    );

    console.log(
        `Enrolled courses: ${state.enrolledCourses.length}`
    );
}

document.addEventListener(
    "DOMContentLoaded",
    initializeApplication
);
