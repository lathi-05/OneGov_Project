const password = document.getElementById("password");
const eye = document.getElementById("eye");

// ==========================
// Show / Hide Password
// ==========================

eye.addEventListener("click", function() {

    if (password.type === "password") {

        password.type = "text";
        eye.classList.replace("fa-eye", "fa-eye-slash");

    } else {

        password.type = "password";
        eye.classList.replace("fa-eye-slash", "fa-eye");

    }

});

// ==========================
// Login
// ==========================

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const pass = password.value.trim();

    const superAdmin = JSON.parse(localStorage.getItem("superAdmin"));

    // Check Registration

    if (superAdmin == null) {

        alert("Please Register First!");

        return;

    }

    // Validate Login

    if (
        email === superAdmin.email &&
        pass === superAdmin.password
    ) {

        alert("Super Admin Login Successful.");

        localStorage.setItem("superAdminLogin", "true");

        window.location.href = "superadmin-dashboard.html";

    } else {

        alert("Invalid Email or Password.");

    }

});