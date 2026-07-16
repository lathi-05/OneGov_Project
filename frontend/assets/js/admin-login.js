const password = document.getElementById("password");
const eye = document.getElementById("eye");

eye.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";
        eye.classList.replace("fa-eye", "fa-eye-slash");

    } else {

        password.type = "password";
        eye.classList.replace("fa-eye-slash", "fa-eye");

    }

});

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value.trim();
    const department = document.getElementById("department").value;

    const admin = JSON.parse(localStorage.getItem("admin"));

    if (admin === null) {
        alert("Please Register First!");
        return;
    }

    if (
        email === admin.email &&
        pass === admin.password &&
        department === admin.department
    ) {

        alert("Login Successful");

        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Email, Password or Department");

    }

});