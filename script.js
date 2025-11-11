const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

togglePassword.addEventListener("click", () => {
  if (password.type === "password") {
    password.type = "text";
    togglePassword.classList.replace("bx-hide", "bx-show");
  } else {
    password.type = "password";
    togglePassword.classList.replace("bx-show", "bx-hide");
  }
});
