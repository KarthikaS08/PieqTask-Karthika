let isDefault = true;

document.getElementById("colorBtn").addEventListener("click", function () {
    if (isDefault) {
        document.body.style.backgroundColor = "#f4a261"; // orange shade
    } else {
        document.body.style.backgroundColor = "#dff5e1"; // green shade
    }
    isDefault = !isDefault;
});