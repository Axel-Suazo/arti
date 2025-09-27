document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then(() => {
      localStorage.setItem("logueado", "true");
      window.location.href = "home.html";
    })
    .catch((error) => {
      document.getElementById("registerError").textContent = "Error: " + error.message;
    });
});

// Mostrar/ocultar contraseña
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

// Mostrar candado cerrado por defecto
togglePassword.textContent = "🔒";

togglePassword.addEventListener("click", () => {
  const type = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = type;
  togglePassword.textContent = type === "password" ? "🔒" : "🔓";
});
