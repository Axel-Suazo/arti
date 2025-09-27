const intro = document.getElementById("intro");
const selector = document.getElementById("seleccion-sonidos");
const ejercicioCont = document.getElementById("ejercicio");
const progreso = document.getElementById("progreso");
const imgEjercicio = document.getElementById("img-ejercicio");
const letraElemento = document.getElementById("letra-sonido");
const feedback = document.getElementById("feedback");
const audio = document.getElementById("audio-sonido");

let datosSonidos = {
  F: [
    { imagen: "../imagenes/foca.jpg", sonido: "../audios/f.mp3" },
    { imagen: "../imagenes/fuego.jpg", sonido: "../audios/f.mp3" },
    { imagen: "../imagenes/falda.jpg", sonido: "../audios/f.mp3" },
    { imagen: "../imagenes/flor.jpg", sonido: "../audios/f.mp3" },
    { imagen: "../imagenes/futbol.jpg", sonido: "../audios/f.mp3" },
  ],
  S: [
    { imagen: "../imagenes/sol.jpg", sonido: "../audios/s.mp3" },
    { imagen: "../imagenes/sapo.jpg", sonido: "../audios/s.mp3" },
    { imagen: "../imagenes/silla.jpg", sonido: "../audios/s.mp3" },
    { imagen: "../imagenes/sopa.jpg", sonido: "../audios/s.mp3" },
    { imagen: "../imagenes/sandia.jpg", sonido: "../audios/s.mp3" },
  ],
  Z: [
    { imagen: "../imagenes/zorro.jpg", sonido: "../audios/z.mp3" },
    { imagen: "../imagenes/zapato.jpg", sonido: "../audios/z.mp3" },
    { imagen: "../imagenes/zanahoria.jpg", sonido: "../audios/z.mp3" },
    { imagen: "../imagenes/ziper.jpg", sonido: "../audios/z.mp3" },
    { imagen: "../imagenes/zebra.jpg", sonido: "../audios/z.mp3" },
  ],
  J: [
    { imagen: "../imagenes/jarra.jpg", sonido: "../audios/j.mp3" },
    { imagen: "../imagenes/jirafa.jpg", sonido: "../audios/j.mp3" },
    { imagen: "../imagenes/jabali.jpg", sonido: "../audios/j.mp3" },
    { imagen: "../imagenes/jinete.jpg", sonido: "../audios/j.mp3" },
    { imagen: "../imagenes/jabon.jpg", sonido: "../audios/j.mp3" },

    
  ],
  CH: [
    { imagen: "../imagenes/chocolate.jpg", sonido: "../audios/ch.mp3" },
    { imagen: "../imagenes/chaleco.jpg", sonido: "../audios/ch.mp3" },
    { imagen: "../imagenes/chicles.jpg", sonido: "../audios/ch.mp3" },
    { imagen: "../imagenes/chile.jpg", sonido: "../audios/ch.mp3" },
    { imagen: "../imagenes/chupon.jpg", sonido: "../audios/ch.mp3" },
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
