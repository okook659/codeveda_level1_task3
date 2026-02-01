const form = document.getElementById("signupForm");
const togglePassword = document.getElementById("togglePassword");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let role = document.getElementById("role").value;

  let valid = true;

  document.querySelectorAll(".error").forEach(el => el.textContent = "");

  if (name === "") {
    document.getElementById("nameError").textContent = "Required name";
    valid = false;
  }

  if (!email.includes("@")) {
    document.getElementById("emailError").textContent = "Invalid email";
    valid = false;
  }

  if (password.length < 6) {
    document.getElementById("passwordError").textContent = "Password must at least have 6 caracters";
    valid = false;
  }

  if (password !== confirmPassword) {
    document.getElementById("confirmError").textContent = "The two passwords don't match";
    valid = false;
  }

  if (role === "") {
    document.getElementById("roleError").textContent = "Choose a type";
    valid = false;
  }

  if (valid) {
    document.getElementById("successModal").style.display = "block";
    form.reset();
  }
});


togglePassword.addEventListener("click", function() {
  const passwordInput = document.getElementById("password");
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
  } else {
    passwordInput.type = "password";
  }
});

document.getElementById("closeModal").addEventListener("click", function() {
  document.getElementById("successModal").style.display = "none";
});
