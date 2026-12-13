const { readStudents, saveStudents, readCourses, saveCourses, nextId, toPublic } = require("../utils/db.js");
const { isNonEmptyString } = require("../utils/validate.js");
const createError = require("../utils/createError.js");

// GET /courses
const getAllCourses = (req, res) => {
    res.json({ status: "Success", data: readCourses() });
};

// GET /courses/:courseId
const getCourseById = (req, res) => {
    res.json({ status: "Success", data: req.courses[req.courseIndex] });
};

// GET /courses/:courseId/students
const getAllMembersOfCourse = (req, res) => {
    const course = req.courses[req.courseIndex];
    const members = readStudents()
        .filter(student => course.courseStudents.includes(student.studentId))
        .map(toPublic);

    res.json({ status: "Success", data: members });
};

// POST /courses   body: { courseName, creditCount }
const createCourse = (req, res, next) => {
    const { courseName, creditCount } = req.body ?? {};

    if (!isNonEmptyString(courseName)) {
        return next(createError(400, "courseName is required string"));
    }

    if (!Number.isInteger(creditCount) || creditCount <= 0) {
        return next(createError(400, "creditCount must be a positive integer"));
    }

    const courses = readCourses();
    const name = courseName.trim();

    if (courses.some(course => course.courseName.toLowerCase() === name.toLowerCase())) {
        return next(createError(409, "This course already exists"));
    }

    const course = { courseName: name, creditCount, courseStudents: [], courseId: nextId("courseId") };
    courses.push(course);
    saveCourses(courses);

    res.status(201).json({ status: "Success", data: course });
};

// PUT /courses/:courseId/students/:studentId
const addNewCourseMember = (req, res, next) => {
    const course = req.courses[req.courseIndex];
    const student = req.students[req.studentIndex];

    if (course.courseStudents.includes(student.studentId)) {
        return next(createError(409, "Student is already in this course"));
    }

    course.courseStudents.push(student.studentId);
    student.courses.push(course.courseId);

    saveCourses(req.courses);
    saveStudents(req.students);

    res.json({ status: "Success", message: "Student registered in course successfully" });
};

// DELETE /courses/:courseId/students/:studentId
const removeCourseMember = (req, res, next) => {
    const course = req.courses[req.courseIndex];
    const student = req.students[req.studentIndex];

    if (!course.courseStudents.includes(student.studentId)) {
        return next(createError(404, "Student is not in this course"));
    }

    course.courseStudents = course.courseStudents.filter(id => id !== student.studentId);
    student.courses = student.courses.filter(id => id !== course.courseId);

    saveCourses(req.courses);
    saveStudents(req.students);

    res.status(204).end();
};

// DELETE /courses/:courseId
const deleteCourse = (req, res) => {
    const [removed] = req.courses.splice(req.courseIndex, 1);

    // remove the course from every student too
    const students = readStudents().map(student => ({
        ...student,
        courses: student.courses.filter(id => id !== removed.courseId),
    }));

    saveCourses(req.courses);
    saveStudents(students);

    res.status(204).end();
};

module.exports = {
    getAllCourses,
    getCourseById,
    getAllMembersOfCourse,
    createCourse,
    addNewCourseMember,
    removeCourseMember,
    deleteCourse,
};
