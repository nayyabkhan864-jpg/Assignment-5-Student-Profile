
/* =================================
   STUDENT PROFILE - ES6+ JAVASCRIPT
================================= */

// 1. Student Information Object

const student = {
    name: "Faiza Fida",
    course: "Information Technology",
    semester: 7
};

// 2. Object Destructuring

const { name, course, semester } = student;

// 3. Arrow Function + Template Literal

const generateProfile = () => {
    return `Hello! My name is ${name}. I am currently studying ${course} and I am in semester ${semester}. I enjoy learning new technologies, improving my skills, and exploring creative ideas. My goal is to continue growing academically and professionally. Welcome to my student profile!`;
};

// 4. Display Student Information

document.getElementById("studentName").textContent = name;

document.getElementById("studentCourse").textContent = course;

document.getElementById("studentSemester").textContent =
    `Semester ${semester}`;

// 5. Generate Student Initial

const initial = name.trim().charAt(0).toUpperCase();


// 6. Display Generated Introduction

document.getElementById("profileMessage").textContent =
    generateProfile();
// Student profile project completed successfully.