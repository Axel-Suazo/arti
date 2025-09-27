document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then(() => {
      localStorage.setItem("logueado", "true");
      window.location.href = "home.html"; // Redirige si todo bien
    })
    .catch((error) => {
      document.getElementById("loginError").textContent = "Correo o contraseña incorrectos.";
    });
});

// Mostrar/ocultar contraseña
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {
  const type = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = type;
  togglePassword.textContent = type === "password" ? "🔒" : "🔓";

});
