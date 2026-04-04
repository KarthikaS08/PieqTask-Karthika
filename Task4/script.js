document.getElementById("addBtn").addEventListener("click", function () {

    let input = document.getElementById("taskInput");
    let taskText = input.value;

    // prevent empty input
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    // create new li
    let li = document.createElement("li");
    li.innerText = taskText;

    // append to ul
    document.getElementById("taskList").appendChild(li);

    // clear input
    input.value = "";
});