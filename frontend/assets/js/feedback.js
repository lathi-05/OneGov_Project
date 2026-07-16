document.getElementById("feedbackForm").addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Thank you for your feedback!");

    document.getElementById("feedbackForm").reset();

});

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    if (confirm("Do you want to logout?")) {

        window.location.href = "../index.html";

    }

});