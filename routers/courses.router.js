const express = require("express");
const { findCourse, findStudent } = require("../utils/validate.js");
const {
    getAllCourses,
    getCourseById,
    getAllMembersOfCourse,
    createCourse,
    addNewCourseMember,
    removeCourseMember,
    deleteCourse,
} = require("../controllers/courses.controller.js");

// course -> courseId, courseName, creditCount, courseStudents

const coursesRouter = express.Router();

coursesRouter.route("/")
    .get(getAllCourses)
    .post(createCourse);

coursesRouter.route("/:courseId")
    .all(findCourse)
    .get(getCourseById)
    .delete(deleteCourse);

coursesRouter.get("/:courseId/students", findCourse, getAllMembersOfCourse);

coursesRouter.route("/:courseId/students/:studentId")
    .all(findCourse, findStudent)
    .put(addNewCourseMember)
    .delete(removeCourseMember);

module.exports = coursesRouter;