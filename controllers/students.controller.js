const { readStudents, saveStudents, readCourses, saveCourses, nextId, toPublic } = require("../utils/db.js");
const { isNonEmptyString } = require("../utils/validate.js");
const createError = require("../utils/createError.js");

// GET /students
const getAllStudents = (req, res) => {
    const students = readStudents().map(toPublic);
    res.json({ status: "Success", data: students });
};

// GET /students/:studentId
const getStudentById = (req, res) => {
    const student = req.students[req.studentIndex];
    res.json({ status: "Success", data: toPublic(student) });
};

// GET /students/:studentId/courses
const getAllCoursesOfStudent = (req, res) => {
    const student = req.students[req.studentIndex];
    const studentCourses = readCourses().filter(course => student.courses.includes(course.courseId));

    res.json({ status: "Success", data: studentCourses });
};

// POST /students   body: { fullname, email, password }
const createStudent = (req, res, next) => {
    const { fullname, email, password } = req.body ?? {};

    if (!isNonEmptyString(fullname) || !isNonEmptyString(email) || !isNonEmptyString(password)) {
        return next(createError(400, "fullname, email and password are required strings"));
    }

    if (!email.includes("@")) {
        return next(createError(400, "Email is not valid"));
    }

    const students = readStudents();

    if (students.some(student => student.email === email)) {
        return next(createError(409, "Student with this email already exists"));
    }

    const student = { fullname: fullname.trim(), email, password, courses: [], studentId: nextId("studentId") };
    students.push(student);
    saveStudents(students);

    res.status(201).json({ status: "Success", data: toPublic(student) });
};

// PUT /students/:studentId   body: { fullname, email }
const changeStudentFullData = (req, res, next) => {
    const { fullname, email } = req.body ?? {};

    if (!isNonEmptyString(fullname) || !isNonEmptyString(email)) {
        return next(createError(400, "fullname and email are required strings"));
    }

    if (!email.includes("@")) {
        return next(createError(400, "Email is not valid"));
    }

    const { students, studentIndex } = req;
    const current = students[studentIndex];

    // email must be unique, but the student may keep his own email
    if (students.some(student => student.email === email && student.studentId !== current.studentId)) {
        return next(createError(409, "Student with this email already exists"));
    }

    students[studentIndex] = { ...current, fullname: fullname.trim(), email };
    saveStudents(students);

    res.json({ status: "Success", data: toPublic(students[studentIndex]) });
};

// PATCH /students/:studentId/password   body: { password }
const changeStudentPassword = (req, res, next) => {
    const { password } = req.body ?? {};

    if (!isNonEmptyString(password)) {
        return next(createError(400, "password is required"));
    }

    req.students[req.studentIndex].password = password;
    saveStudents(req.students);

    res.json({ status: "Success", message: "Password changed successfully" });
};

// DELETE /students/:studentId
const deleteStudent = (req, res) => {
    const [removed] = req.students.splice(req.studentIndex, 1);

    // remove the student from every course too
    const courses = readCourses().map(course => ({
        ...course,
        courseStudents: course.courseStudents.filter(id => id !== removed.studentId),
    }));

    saveStudents(req.students);
    saveCourses(courses);

    res.status(204).end();
};

module.exports = {
    getAllStudents,
    getStudentById,
    getAllCoursesOfStudent,
    createStudent,
    changeStudentFullData,
    changeStudentPassword,
    deleteStudent,
};
