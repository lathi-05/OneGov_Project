document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Are you sure you want to logout?")) {

        window.location.href = "../index.html";

    }

});