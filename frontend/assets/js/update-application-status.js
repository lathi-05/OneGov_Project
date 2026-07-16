document.getElementById("statusForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const applicationId = document.getElementById("applicationId").value;

    const status = document.getElementById("newStatus").value;

    if (applicationId === "" || status === "") {

        alert("Please fill all fields.");

        return;

    }

    document.getElementById("currentStatus").value = status;

    alert("Application Status Updated Successfully.");

});

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Do you want to logout?")) {

        window.location.href = "admin-login.html";

    }

});