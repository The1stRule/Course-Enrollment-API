const { readStudents, readCourses } = require("./db.js");
const createError = require("./createError.js");

const parseId = (value) => {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
};

const findStudent = (req, res, next) => {
    const id = parseId(req.params.studentId);

    if (id === null) {
        return next(createError(400, "Student id must be a positive integer"));
    }

    const students = readStudents();
    const index = students.findIndex(student => student.studentId === id);

    if (index === -1) {
        return next(createError(404, "Student not found"));
    }

    req.students = students;
    req.studentIndex = index;
    next();
};

const findCourse = (req, res, next) => {
    const id = parseId(req.params.courseId);

    if (id === null) {
        return next(createError(400, "Course id must be a positive integer"));
    }

    const courses = readCourses();
    const index = courses.findIndex(course => course.courseId === id);

    if (index === -1) {
        return next(createError(404, "Course not found"));
    }

    req.courses = courses;
    req.courseIndex = index;
    next();
};

const isNonEmptyString = (value) => typeof value === "string" && value.trim() !== "";

module.exports = { findStudent, findCourse, isNonEmptyString };
