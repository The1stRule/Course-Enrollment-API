const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "data");

const readJson = (file) =>
    JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), "utf-8"));

const writeJson = (file, data) =>
    fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 4), "utf-8");

const nextId = (key) => {
    const counters = readJson("counters.json");
    counters[key] += 1;
    writeJson("counters.json", counters);
    return counters[key];
};

const toPublic = ({ password, ...student }) => student;

module.exports = {
    readStudents: () => readJson("students.json"),
    saveStudents: (data) => writeJson("students.json", data),
    readCourses: () => readJson("courses.json"),
    saveCourses: (data) => writeJson("courses.json", data),
    nextId,
    toPublic,
};
