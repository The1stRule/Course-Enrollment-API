const express = require("express");
const studentsRouter = require("./routers/students.router.js");
const coursesRouter = require("./routers/courses.router.js");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/students", studentsRouter);
app.use("/courses", coursesRouter);

app.use((req, res) => {
    res.status(404).json({ status: "Failed", message: "Route not found" });
});

app.use((err, req, res, next) => {
    const status = err.status || 500;
    if (status === 500) console.error(err);

    res.status(status).json({
        status: "Failed",
        message: status === 500 ? "Internal server error" : err.message,
    });
});

app.listen(PORT, () => {
    console.log(`Server listens on port ${PORT}...`);
});
