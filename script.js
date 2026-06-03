// Register buttons on Home Page
let btn = document.getElementById("registerBtn");

if (btn) {
    btn.addEventListener("click", function () {
        window.location.href = "register.html";
    });
}

let navBtn = document.getElementById("registerNowBtn");

if (navBtn) {
    navBtn.addEventListener("click", function () {
        window.location.href = "register.html";
    });
}

// Register Form
let form = document.getElementById("registerForm");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        // Show Success Popup
        document.getElementById("successPopup").style.display = "flex";
    });
}

// OK Button in Popup
let okBtn = document.getElementById("okBtn");

if (okBtn) {
    okBtn.addEventListener("click", function () {

        // Hide Popup
        document.getElementById("successPopup").style.display = "none";

        // Go Back to Home Page
        window.location.href = "index.html";
    });
}