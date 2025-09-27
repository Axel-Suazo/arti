// Proteger el acceso directo sin login
if (localStorage.getItem("logueado") !== "true") {
    window.location.href = "index.html";
  }
  
  // Función para ir a la actividad
  function irA(pagina) {
    window.location.href = pagina;
  }
  
  // Cerrar sesión
  function cerrarSesion() {
    localStorage.removeItem("logueado");
    window.location.href = "../index.html";
  }
  