
const changeButton = document.getElementById("changeButton");
const status = document.getElementById("status");

changeButton.addEventListener("click", function() {
    status.textContent = "Welcome! JavaScript is working successfully.";
});

const addButton = document.getElementById("addButton");

addButton.addEventListener("click", function() {
    const first = Number(document.getElementById("firstMarks").value);
    const second = Number(document.getElementById("secondMarks").value);

    const total = first + second;

    document.getElementById("total").textContent =
        "Total Marks: " + total;
});
