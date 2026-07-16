document.getElementById("birthForm").addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Birth Certificate Application Submitted Successfully.");

    window.location.href = "my-applications.html";

});

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Do you want to logout?")) {

        localStorage.removeItem("userLogin");

        window.location.href = "../index.html";

    }

});