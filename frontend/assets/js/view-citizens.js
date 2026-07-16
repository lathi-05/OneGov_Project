document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Logout?")) {

        window.location.href = "admin-login.html";

    }

});