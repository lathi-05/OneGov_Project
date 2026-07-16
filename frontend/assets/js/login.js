function togglePassword() {

    let password = document.getElementById("password");
    let eye = document.getElementById("eye");

    if (password.type === "password") {
        password.type = "text";
        eye.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        password.type = "password";
        eye.classList.replace("fa-eye-slash", "fa-eye");
    }
}

document.querySelector("form").addEventListener("submit", function(e) {

    e.preventDefault();

    let email = document.querySelector("input[type='email']").value.trim();
    let password = document.getElementById("password").value;

    fetch("http://localhost:8080/api/citizens/login", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            email: email,
            password: password
        })

    })

    .then(response => response.text())

    .then(data => {

        if (data === "Login Successful") {

            alert("✅ Login Successful");

            window.location.href = "dashboard.html";

        } else {

            alert("❌ " + data);

        }

    })

    .catch(error => {

        console.error(error);

        alert("❌ Server Error");

    });

});