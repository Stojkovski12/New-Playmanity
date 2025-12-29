function validate() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "user") {
        alert("Successfully logged in!");
        window.location.href = "index1.html";
        return false; // stop form refresh
    } else {
        alert("Login failed!");
        return false;
    }
}
