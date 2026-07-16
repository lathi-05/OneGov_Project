document.getElementById("complaintForm").addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Complaint Submitted Successfully!");

    this.reset();

});

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Do you want to logout?")) {

        window.location.href = "../index.html";

    }

});