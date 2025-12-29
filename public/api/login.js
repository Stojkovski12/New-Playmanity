document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ Successfully logged in!");
      window.location.href = "index1.html";
    } else {
      alert("❌ " + (data.message || "Login failed"));
    }
  } catch (err) {
    alert("❌ Server not running (start app.js)");
  }
});
