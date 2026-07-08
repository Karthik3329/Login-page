// Toggle Animation

const container = document.getElementById("container");

const registerBtn = document.getElementById("register");

const loginBtn = document.getElementById("login");

registerBtn.addEventListener("click", () => {
    container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
    container.classList.remove("active");
});



// ===========================
// Admin Login
// ===========================

function admin() {

    const adminEmail = document.getElementById("admin-email").value.trim();

    const adminPassword = document.getElementById("admin-password").value.trim();

    if (
        adminEmail === "tmv3329@gmail.com" &&
        adminPassword === "123"
    ) {

        window.location.href = "admin.html";

    } else {

        alert("Invalid Admin Email or Password");

    }

}



// ===========================
// User Login
// ===========================

function userLogin() {

    const userEmail = document.getElementById("user-email").value.trim();

    const userPassword = document.getElementById("user-password").value.trim();

    // Example User Credentials
    if (
        userEmail === "user@gmail.com" &&
        userPassword === "123"
    ) {

        alert("User Login Successful!");

        window.location.href = "home.html";

    } else {

        alert("Invalid User Email or Password");

    }

}