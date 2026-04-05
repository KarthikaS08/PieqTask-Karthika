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