const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const eye1 = document.getElementById("eye1");
const eye2 = document.getElementById("eye2");

// ==============================
// Show / Hide Password
// ==============================

eye1.addEventListener("click", function() {

    if (password.type === "password") {

        password.type = "text";
        eye1.classList.replace("fa-eye", "fa-eye-slash");

    } else {

        password.type = "password";
        eye1.classList.replace("fa-eye-slash", "fa-eye");

    }

});

// ==============================
// Show / Hide Confirm Password
// ==============================

eye2.addEventListener("click", function() {

    if (confirmPassword.type === "password") {

        confirmPassword.type = "text";
        eye2.classList.replace("fa-eye", "fa-eye-slash");

    } else {

        confirmPassword.type = "password";
        eye2.classList.replace("fa-eye-slash", "fa-eye");

    }

});

// ==============================
// Register
// ==============================

document.getElementById("registerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();

    const email = document.getElementById("email").value.trim();

    const empid = document.getElementById("empid").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const pass = password.value.trim();

    const confirm = confirmPassword.value.trim();

    // Empty Validation

    if (
        fullname === "" ||
        email === "" ||
        empid === "" ||
        mobile === "" ||
        pass === "" ||
        confirm === ""
    ) {

        alert("Please fill all the fields.");

        return;

    }

    // Email Validation

    const emailPattern = /^[a-zA-Z0-9._%+-]+@onegov\.gov$/;

    if (!emailPattern.test(email)) {

        alert("Official email must end with @onegov.gov");

        return;

    }

    // Mobile Validation

    const mobilePattern = /^[6-9]\d{9}$/;

    if (!mobilePattern.test(mobile)) {

        alert("Enter a valid 10-digit mobile number.");

        return;

    }

    // Password Length

    if (pass.length < 6) {

        alert("Password must contain at least 6 characters.");

        return;

    }

    // Password Match

    if (pass !== confirm) {

        alert("Passwords do not match.");

        return;

    }

    // Save Data

    const superAdmin = {

        fullname: fullname,

        email: email,

        empid: empid,

        mobile: mobile,

        password: pass

    };

    localStorage.setItem("superAdmin", JSON.stringify(superAdmin));

    alert("Super Admin Registered Successfully.");

    window.location.href = "superadmin-login.html";

});