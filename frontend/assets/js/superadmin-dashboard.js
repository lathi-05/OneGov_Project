// Logout

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Do you want to logout?")) {

        localStorage.removeItem("superAdminLogin");

        window.location.href = "superadmin-login.html";

    }

});

// Dashboard Counts
// Backend integration later

document.getElementById("citizens").innerHTML = "0";

document.getElementById("admins").innerHTML = "0";

document.getElementById("applications").innerHTML = "0";

document.getElementById("departments").innerHTML = "4";