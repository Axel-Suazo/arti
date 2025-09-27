const intro = document.getElementById("intro");
const selector = document.getElementById("seleccion-sonidos");
const ejercicioCont = document.getElementById("ejercicio");
const progreso = document.getElementById("progreso");
const imgEjercicio = document.getElementById("img-ejercicio");
const letraElemento = document.getElementById("letra-sonido");
const feedback = document.getElementById("feedback");
const audio = document.getElementById("audio-sonido");

let datosSonidos = {
  L: [
    { imagen: "../imagenes/luna.jpg", sonido: "../audios/l.mp3" },
    { imagen: "../imagenes/lampara.jpg", sonido: "../audios/l.mp3" },
    { imagen: "../imagenes/lobo.jpg", sonido: "../audios/l.mp3" },
    { imagen: "../imagenes/limon.jpg", sonido: "../audios/l.mp3" },
    { imagen: "../imagenes/leon.jpg", sonido: "../audios/l.mp3" },
  ],
  
  R: [
    { imagen: "../imagenes/tijera.jpg",sonido: "../audios/r.mp3" },
    { imagen: "../imagenes/arbol.jpg", sonido: "../audios/r.mp3" },
    { imagen: "../imagenes/mariposa.jpg", sonido: "../audios/r.mp3" },
    { imagen: "../imagenes/corona.jpg", sonido: "../audios/r.mp3" },
    { imagen: "../imagenes/pera.jpg", sonido: "../audios/r.mp3" },
  ],
  RR: [
    { imagen: "../imagenes/perro.jpg", sonido: "../audios/rr.mp3" },
    { imagen: "../imagenes/gorra.jpg", sonido: "../audios/rr.mp3" },
    { imagen: "../imagenes/carreta.jpg", sonido: "../audios/rr.mp3" },
    { imagen: "../imagenes/correo.jpg", sonido: "../audios/rr.mp3" },
    { imagen: "../imagenes/carro.jpg", sonido: "../audios/rr.mp3" },
  ]
};

let ejercicios = [];
let letraActual = "";
let indice = 0;
let correctas = 0;

function mostrarSeleccion() {
  intro.style.display = "none";
  selector.style.display = "block";
}

function seleccionarLetra(letra) {
  letraActual = letra;
  ejercicios = datosSonidos[letra];
  indice = 0;
  correctas = 0;
  selector.style.display = "none";
  ejercicioCont.style.display = "block";
  mostrarEjercicio();
}

function mostrarEjercicio() {
  const actual = ejercicios[indice];
  imgEjercicio.src = actual.imagen;
  letraElemento.textContent = letraActual;
  progreso.textContent = `Ejercicio ${indice + 1} de ${ejercicios.length}`;
  feedback.textContent = "";
}

function reproducirSonido() {
  audio.src = ejercicios[indice].sonido;
  audio.play();
}

function responder(correcto) {
  if (correcto) {
    correctas++;
    mostrarConfeti();
    feedback.textContent = "¡Muy bien! 🎉";
    feedback.style.color = "#00cc66";
    setTimeout(siguienteEjercicio, 1200);
  } else {
    feedback.innerHTML = `¡Ups! Inténtalo de nuevo 🙈<br><button onclick="siguienteEjercicio()">Siguiente ejercicio ➡️</button>`;
    feedback.style.color = "#ff3333";
  }
}

function siguienteEjercicio() {
  indice++;
  if (indice < ejercicios.length) {
    mostrarEjercicio();
  } else {
    terminarEjercicio();
  }
}

function terminarEjercicio() {
  let mensaje = correctas === ejercicios.length
    ? "¡Excelente! ¡Hiciste todos bien! 🎉👏"
    : correctas >= 3
    ? `¡Muy bien! Acertaste ${correctas} de ${ejercicios.length} 👌`
    : `¡Ánimo! Acertaste ${correctas} de ${ejercicios.length}. ¡Sigue practicando! 💪`;

  Swal.fire({
    title: `¡Completaste la letra ${letraActual}!`,
    html: `<p style="font-size: 22px;">${mensaje}</p><p>¿Quieres practicar otra letra?</p>`,
    icon: "success",
    confirmButtonText: "Sí, volver al menú",
    confirmButtonColor: "#00bfff"
  }).then(() => location.reload());
}


function mostrarConfeti() {
  confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
}
