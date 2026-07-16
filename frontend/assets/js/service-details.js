// Logout

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Do you want to logout?")) {

        localStorage.removeItem("userLogin");

        window.location.href = "../index.html";

    }

});