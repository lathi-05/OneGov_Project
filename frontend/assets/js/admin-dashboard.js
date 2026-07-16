// Logout

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Do you want to logout?")) {

        window.location.href = "admin-login.html";

    }

});