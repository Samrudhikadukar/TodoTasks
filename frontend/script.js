function clearErrors() {
  document.querySelectorAll(".error").forEach(e => e.innerText = "");
}

function showLogin() {
  clearErrors();
  registerBox.style.display = "none";
  loginBox.style.display = "block";
}

function showRegister() {
  clearErrors();
  loginBox.style.display = "none";
  registerBox.style.display = "block";
}

/* ================= REGISTER VALIDATION ================= */

function register() {
  clearErrors();
  let valid = true;

  let name = rname.value.trim();
  let email = remail.value.trim();
  let password = rpassword.value;

  // Name
  if (name === "") {
    rnameErr.innerText = "Name is required";
    valid = false;
  } else if (!/^[A-Za-z ]{3,}$/.test(name)) {
    rnameErr.innerText = "Min 3 letters, only alphabets";
    valid = false;
  }

  // Email
  if (email === "") {
    remailErr.innerText = "Email is required";
    valid = false;
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    remailErr.innerText = "Invalid email format";
    valid = false;
  }

  // Password
  if (password === "") {
    rpasswordErr.innerText = "Password is required";
    valid = false;
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}/.test(password)) {
    rpasswordErr.innerText =
      "Min 8 chars, 1 uppercase, 1 lowercase, 1 number";
    valid = false;
  }

  if (!valid) return;

  // API CALL
  fetch("http://localhost:8080/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  })
  .then(res => res.text())
  .then(msg => alert(msg));
}

/* ================= LOGIN VALIDATION ================= */

function login() {
  clearErrors();
  let valid = true;

  let email = lemail.value.trim();
  let password = lpassword.value;

  if (email === "") {
    lemailErr.innerText = "Email is required";
    valid = false;
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    lemailErr.innerText = "Invalid email";
    valid = false;
  }

  if (password === "") {
    lpasswordErr.innerText = "Password is required";
    valid = false;
  }

  if (!valid) return;

  fetch("http://localhost:8080/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.text())
  .then(msg => alert(msg));
}
