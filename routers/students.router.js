const express = require("express");
const { findStudent } = require("../utils/validate.js");
const {
    getAllStudents,
    getStudentById,
    getAllCoursesOfStudent,
    createStudent,
    changeStudentFullData,
    changeStudentPassword,
    deleteStudent,
} = require("../controllers/students.controller.js");

// student -> studentId, fullname, email, password, courses

const studentsRouter = express.Router();

studentsRouter.route("/")
    .get(getAllStudents)
    .post(createStudent);

studentsRouter.route("/:studentId")
    .all(findStudent)
    .get(getStudentById)
    .put(changeStudentFullData)
    .delete(deleteStudent);

studentsRouter.get("/:studentId/courses", findStudent, getAllCoursesOfStudent);
studentsRouter.patch("/:studentId/password", findStudent, changeStudentPassword);

module.exports = studentsRouter;
