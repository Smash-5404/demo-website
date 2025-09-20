// Form Validation Functions

// Login Validation
function validateLogin(event) {
  event.preventDefault();

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value.trim();

  if (!email || !password) {
    alert("⚠️ Please enter both email and password.");
    return false;
  }

  if (!isValidEmail(email)) {
    alert("⚠️ Please enter a valid email address.");
    return false;
  }

  if (password.length < 6) {
    alert("⚠️ Password must be at least 6 characters.");
    return false;
  }

  alert("✅ Login Successful!");
  return true;
}

// Register Validation
function validateRegister(event) {
  event.preventDefault();

  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-password").value.trim();

  if (!name || !email || !password) {
    alert("⚠️ Please fill all fields.");
    return false;
  }

  if (!isValidEmail(email)) {
    alert("⚠️ Please enter a valid email address.");
    return false;
  }

  if (password.length < 6) {
    alert("⚠️ Password must be at least 6 characters.");
    return false;
  }

  alert("✅ Registration Successful!");
  return true;
}

// Forget Password Validation
function validateForget(event) {
  event.preventDefault();

  const email = document.getElementById("forget-email").value.trim();

  if (!email) {
    alert("⚠️ Please enter your email.");
    return false;
  }

  if (!isValidEmail(email)) {
    alert("⚠️ Please enter a valid email address.");
    return false;
  }

  alert("✅ Reset link sent to " + email);
  return true;
}

// Helper: Check valid email
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}
