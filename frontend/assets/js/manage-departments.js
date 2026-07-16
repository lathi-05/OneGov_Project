document.getElementById("addDepartment").addEventListener("click", function() {

    alert("Backend will open Add Department Form.");

});

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Do you want to logout?")) {

        localStorage.removeItem("superAdminLogin");

        window.location.href = "superadmin-login.html";

    }

});