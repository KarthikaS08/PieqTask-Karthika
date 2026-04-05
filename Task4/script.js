document.getElementById("addBtn").addEventListener("click", function () {

    let input = document.getElementById("taskInput");
    let taskText = input.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerText = taskText;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
});