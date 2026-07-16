document.getElementById("download").addEventListener("click", function() {

    alert("Report Download Started");

});

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Do you want to logout?")) {

        window.location.href = "admin-login.html";

    }

});