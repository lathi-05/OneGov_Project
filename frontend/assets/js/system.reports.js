document.getElementById("downloadReport").addEventListener("click", function() {

    alert("Report Download Started.");

});

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Do you want to logout?")) {

        localStorage.removeItem("superAdminLogin");

        window.location.href = "superadmin-login.html";

    }

});