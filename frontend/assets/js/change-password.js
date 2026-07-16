document.getElementById("passwordForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (newPassword !== confirmPassword) {

        alert("Passwords do not match");

        return;

    }

    alert("Password Updated Successfully");

});

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    window.location.href = "../index.html";

});