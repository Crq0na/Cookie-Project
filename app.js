// ── Page load handler (runs on both index.html and home.html) ──────────
window.onload = function () {
  if (document.getElementById("welcome-msg")) {
    // We are on home.html
    const username = getCookie("username");
    document.getElementById("welcome-msg").textContent =
      "Hello, " + (username || "Guest") + "!";
    document.getElementById("cookie-name").textContent =
      username ? "username" : "Not set";
    document.getElementById("cookie-value").textContent =
      username || "No cookie found";
    document.getElementById("cookie-status").textContent =
      username ? "Active (7-day persistent cookie)" : "No cookie found";
  } else {
    // We are on index.html
    const savedUsername = getCookie("username");
    if (savedUsername) {
      document.getElementById("username").value = savedUsername;
      document.getElementById("rememberMe").checked = true;
    }
  }
};
 
// ── Login function ──────────────────────────────────────────────────────
function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const rememberMe = document.getElementById("rememberMe").checked;
 
  if (username === "" || password === "") {
    document.getElementById("error-msg").textContent = "Please fill in all fields.";
    return;
  }
 
  if (username !== "user1" || password !== "Pwd1") {
    document.getElementById("error-msg").textContent = "Invalid username or password.";
    return;
  }
 
  if (rememberMe) {
    setCookie("username", username, 7);
  } else {
    deleteCookie("username");
  }
 
  window.location.href = "home.html";
}
 
// ── Logout function ─────────────────────────────────────────────────────
function logout() {
  deleteCookie("username");
  window.location.href = "index.html";
}
 
// ── Set a cookie ────────────────────────────────────────────────────────
function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
  const expires = "expires=" + date.toUTCString();
  document.cookie = name + "=" + value + ";" + expires + ";path=/";
}
 
// ── Get a cookie by name ────────────────────────────────────────────────
function getCookie(name) {
  const cookieName = name + "=";
  const cookies = document.cookie.split(";");
  for (let i = 0; i < cookies.length; i++) {
    let c = cookies[i].trim();
    if (c.indexOf(cookieName) === 0) {
      return c.substring(cookieName.length, c.length);
    }
  }
  return "";
}
 
// ── Delete a cookie ─────────────────────────────────────────────────────
function deleteCookie(name) {
  document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/";
}
