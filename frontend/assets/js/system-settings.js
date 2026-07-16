document.getElementById("backup").addEventListener("click", function() {

    alert("Database Backup Started.");

});

document.getElementById("reset").addEventListener("click", function() {

    if (confirm("Do you want to reset the system?")) {

        alert("System Reset Successfully.");

    }

});

document.getElementById("save").addEventListener("click", function() {

    alert("Settings Saved Successfully.");

});

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Do you want to logout?")) {

        localStorage.removeItem("superAdminLogin");

        window.location.href = "superadmin-login.html";

    }

});