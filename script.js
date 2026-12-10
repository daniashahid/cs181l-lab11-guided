console.log("JavaScript is connected");

const statusParagraph = document.getElementById("status");
const changeButton = document.getElementById("changeButton");

changeButton.addEventListener("click", function () {
    statusParagraph.textContent = "Button clicked successfully";
});

console.log("----- TASK 2: Variables and Operators -----");

const studentName = "Dania";
let marks = 72;
const bonusMarks = 13;

console.log("Student Name:", studentName);
console.log("Original Marks:", marks);

marks = marks + bonusMarks;
console.log("Updated Marks:", marks);

console.log("Data type of studentName:", typeof studentName);
console.log("Data type of marks:", typeof marks);

console.log("Updated marks are 50 or above:", marks >= 50);


console.log("----- TASK 3: Grade Checker -----");

function showGrade(studentMarks) {
    if (studentMarks >= 80) {
        return "A";
    } else if (studentMarks >= 70) {
        return "B";
    } else if (studentMarks >= 60) {
        return "C";
    } else if (studentMarks >= 50) {
        return "D";
    } else {
        return "F";
    }
}

console.log("Marks: 85, Grade:", showGrade(85));
console.log("Marks: 65, Grade:", showGrade(65));
console.log("Marks: 40, Grade:", showGrade(40));


console.log("----- TASK 4: PASS or FAIL -----");

function checkResult(marks) {
    if (marks >= 50) {
        return "PASS";
    } else {
        return "FAIL";
    }
}

console.log("Result for 75:", checkResult(75));
console.log("Result for 35:", checkResult(35));



console.log("----- TASK 5: Array and For Loop -----");

const sampleMarks = [62, 75, 81, 49, 90];

console.log("First value:", sampleMarks[0]);
console.log("Third value:", sampleMarks[2]);

for (let i = 0; i < sampleMarks.length; i++) {
    console.log("Mark", i + 1, ":", sampleMarks[i]);
}



console.log("----- TASK 6: Student Information Object and JSON -----");

const student = {
    name: "Dania",
    rollNumber: "2604306",
    marks: 85
};

console.log("Student Name:", student.name);
console.log("Student Marks:", student.marks);

const studentJSON = JSON.stringify(student);
console.log("JSON Text:", studentJSON);

const studentFromJSON = JSON.parse(studentJSON);
console.log("Roll Number after JSON.parse():", studentFromJSON.rollNumber);



const firstMarksInput = document.getElementById("firstMarks");
const secondMarksInput = document.getElementById("secondMarks");
const addButton = document.getElementById("addButton");
const totalParagraph = document.getElementById("total");

addButton.addEventListener("click", function () {
    const firstMarks = Number(firstMarksInput.value);
    const secondMarks = Number(secondMarksInput.value);
    const totalMarks = firstMarks + secondMarks;

    totalParagraph.textContent = "Total: " + totalMarks;
});

