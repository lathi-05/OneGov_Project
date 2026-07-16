function togglePassword() {

    let password = document.getElementById("password");
    let eye = document.getElementById("eye1");

    if (password.type === "password") {
        password.type = "text";
        eye.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        password.type = "password";
        eye.classList.replace("fa-eye-slash", "fa-eye");
    }

}

function toggleConfirmPassword() {

    let password = document.getElementById("confirmPassword");
    let eye = document.getElementById("eye2");

    if (password.type === "password") {
        password.type = "text";
        eye.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        password.type = "password";
        eye.classList.replace("fa-eye-slash", "fa-eye");
    }

}

document.getElementById("registerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let aadhaar = document.getElementById("aadhaar").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let message = document.getElementById("message");

    message.style.color = "red";

    if (name.length < 3) {
        message.innerHTML = "Enter a valid full name.";
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        message.innerHTML = "Enter a valid email address.";
        return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
        message.innerHTML = "Enter a valid 10-digit mobile number.";
        return;
    }

    if (!/^\d{12}$/.test(aadhaar)) {
        message.innerHTML = "Aadhaar number must contain 12 digits.";
        return;
    }

    if (password.length < 6) {
        message.innerHTML = "Password must be at least 6 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.innerHTML = "Passwords do not match.";
        return;
    }

    fetch("http://localhost:8080/api/citizens/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                fullname: name,
                email: email,
                mobile: mobile,
                aadhaar: aadhaar,
                password: password

            })

        })
        .then(response => response.text())
        .then(data => {

            if (data === "Registration Successful") {

                message.style.color = "green";
                message.innerHTML = data;

                setTimeout(() => {
                    window.location.href = "login.html";
                }, 1500);

            } else {

                message.style.color = "red";
                message.innerHTML = data;

            }

        })
        .catch(error => {

            console.error(error);

            message.style.color = "red";
            message.innerHTML = "Server Error. Check Browser Console (F12).";

        });

});