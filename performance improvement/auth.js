// Helper to get users from localStorage
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// Helper to save users to localStorage
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// Signup logic
function signup(event) {
  event.preventDefault();

  const fullName = document.getElementById("fullname").value.trim();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm-password").value;

  if (!/^[A-Z]/.test(password)) {
    alert("Password must start with a capital letter.");
    return;
  }

  if ((password.match(/[@$]/g) || []).length < 1) {
    alert("Password must contain at least 1 symbols (@ or $).");
    return;
  }

  if ((password.match(/\d/g) || []).length < 2) {
    alert("Password must contain at least 2 digits.");
    return;
  }

  if (password.length < 5) {
    alert("Password must be at least 5 characters long.");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  const users = getUsers();

  if (users.find((u) => u.username === username)) {
    alert("Username already exists.");
    return;
  }

  users.push({ fullName, username, password });
  saveUsers(users);

  alert("Signup successful!");
  window.location.href = "login.html";
}

// Login logic
function login(event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  const users = getUsers();
  const matchedUser = users.find(
    (user) => user.username === username && user.password === password
  );

  if (!matchedUser) {
    alert("Invalid username or password.");
    return;
  }

  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("currentUser", JSON.stringify(matchedUser));

  window.location.href = "welcome.html";
}

// Toggle eye icon logic
function togglePassword(id) {
  const input = document.getElementById(id);
  if (input.type === "password") {
    input.type = "text";
  } else {
    input.type = "password";
  }
}

// Welcome logic
function showWelcome() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (isLoggedIn && currentUser) {
    const welcomeEl = document.getElementById("welcome-msg");
    if (welcomeEl) {
      welcomeEl.textContent = `Welcome, ${currentUser.fullName}! 🎓`;
    }
  } else {
    alert("Please login first.");
    window.location.href = "login.html";
  }
}

// Logout logic
function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

// Redirect if already logged in (use on login.html)
function redirectIfLoggedIn() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (isLoggedIn && currentUser) {
    window.location.href = "welcome.html";
  }
}
