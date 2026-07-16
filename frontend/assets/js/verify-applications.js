document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Do you want to logout?")) {

        window.location.href = "admin-login.html";

    }

});

document.querySelector(".pending").onclick = function() {

    alert("Application marked as Pending");

}

document.querySelector(".verify").onclick = function() {

    alert("Application moved to Under Verification");

}

document.querySelector(".approve").onclick = function() {

    alert("Application Approved");

}

document.querySelector(".reject").onclick = function() {

    alert("Application Rejected");

}