let isDefault = true;

document.getElementById("colorBtn").addEventListener("click", function () {
    if (isDefault) {
        document.body.style.background = "#f4a261"; // orange shade
    } else {
        document.body.style.backgroundColor = "#dff5e1"; // green shade
    }
    isDefault = !isDefault;
});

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

document.getElementById("contactForm").addEventListener("submit", function (e) {
    
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let errorMsg = document.getElementById("errorMsg");

    if (name === "" || email === "") {
        e.preventDefault();
        errorMsg.innerText = "Please fill in all fields";
        errorMsg.style.color = "red";
    } else {
        errorMsg.innerText = "";
    }
});
