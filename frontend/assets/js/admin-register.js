const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const eye1 = document.getElementById("eye1");
const eye2 = document.getElementById("eye2");

eye1.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        eye1.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        password.type = "password";
        eye1.classList.replace("fa-eye-slash", "fa-eye");
    }
});

eye2.addEventListener("click", () => {
    if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
        eye2.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        confirmPassword.type = "password";
        eye2.classList.replace("fa-eye-slash", "fa-eye");
    }
});

document.getElementById("registerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const admin = {
        fullName: document.getElementById("fullname").value.trim(),
        email: document.getElementById("email").value.trim(),
        employeeId: document.getElementById("empid").value.trim(),
        department: document.getElementById("department").value,
        mobile: document.getElementById("mobile").value.trim(),
        password: document.getElementById("password").value.trim()
    };

    const confirm = document.getElementById("confirmPassword").value.trim();

    if (
        admin.fullName === "" ||
        admin.email === "" ||
        admin.employeeId === "" ||
        admin.department === "" ||
        admin.mobile === "" ||
        admin.password === "" ||
        confirm === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    if (admin.password !== confirm) {
        alert("Passwords do not match");
        return;
    }

    localStorage.setItem("admin", JSON.stringify(admin));

    alert("Registration Successful!");

    window.location.href = "login.html";

});