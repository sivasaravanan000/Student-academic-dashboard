
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter an assignment!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    document.getElementById("assignmentList").appendChild(li);

    input.value = "";
    alert("Assignment added successfully!");
}
