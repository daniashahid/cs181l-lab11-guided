

const changeButton = document.getElementById("changeButton");
const status = document.getElementById("status");

changeButton.addEventListener("click", function() {
    status.textContent = "Thank you for visiting my ICT practical project!";
});

const addButton = document.getElementById("addButton");

addButton.addEventListener("click", function() {
    const first = Number(document.getElementById("firstMarks").value);
    const second = Number(document.getElementById("secondMarks").value);

    const total = first + second;

    document.getElementById("total").textContent =
        "Your Total Marks: " + total;
});

