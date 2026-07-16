// Load Profile

window.onload = function() {

    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {

        document.getElementById("fullname").value = user.fullname || "";

        document.getElementById("email").value = user.email || "";

        document.getElementById("mobile").value = user.mobile || "";

        document.getElementById("aadhaar").value = user.aadhaar || "";

        document.getElementById("gender").value = user.gender || "";

        document.getElementById("dob").value = user.dob || "";

        document.getElementById("address").value = user.address || "";

    }

};

// Update Profile

document.getElementById("profileForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const oldUser = JSON.parse(localStorage.getItem("user"));

    const updatedUser = {

        fullname: document.getElementById("fullname").value,

        email: oldUser.email,

        mobile: document.getElementById("mobile").value,

        aadhaar: document.getElementById("aadhaar").value,

        gender: document.getElementById("gender").value,

        dob: document.getElementById("dob").value,

        address: document.getElementById("address").value,

        password: oldUser.password

    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Profile Updated Successfully");

});

// Logout

document.getElementById("logout").addEventListener("click", function(e) {

    e.preventDefault();

    localStorage.removeItem("isLoggedIn");

    window.location.href = "../index.html";

});