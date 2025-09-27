const contenedorIntro = document.getElementById("intro");
const contenedorVocales = document.getElementById("seleccion-vocales");
const contenedorEjercicio = document.getElementById("ejercicio");
const progreso = document.getElementById("progreso");
const imgEjercicio = document.getElementById("img-ejercicio");
const letraElemento = document.getElementById("letra-sonido");
const feedback = document.getElementById("feedback");
const audioVocal = document.getElementById("audio-vocal");

let ejercicios = [];
let indiceActual = 0;
let vocalSeleccionada = "";
let respuestasCorrectas = 0;

const datosVocales = {
  A: [
    { imagen: "../imagenes/aguila.jpg", sonido: "../audios/a.mp3" },
    { imagen: "../imagenes/abeja.jpg", sonido: "../audios/a.mp3" },
    { imagen: "../imagenes/arana.jpg", sonido: "../audios/a.mp3" },
    { imagen: "../imagenes/arcoiris.jpg", sonido: "../audios/a.mp3" },
    { imagen: "../imagenes/avion.jpg", sonido: "../audios/a.mp3" }
  ],
  E: [
    { imagen: "../imagenes/elefante.jpg", sonido: "../audios/e.mp3" },
    { imagen: "../imagenes/espejo.jpg", sonido: "../audios/e.mp3" },
    { imagen: "../imagenes/elote.jpg", sonido: "../audios/e.mp3" },
    { imagen: "../imagenes/estrella.jpg", sonido: "../audios/e.mp3" },
    { imagen: "../imagenes/escalera.jpg", sonido: "../audios/e.mp3" }
  ],
  I: [
    { imagen: "../imagenes/iguana.jpg", sonido: "../audios/i.mp3" },
    { imagen: "../imagenes/iglesia.jpg", sonido: "../audios/i.mp3" },
    { imagen: "../imagenes/iglu.jpg", sonido: "../audios/i.mp3" },
    { imagen: "../imagenes/iman.jpg", sonido: "../audios/i.mp3" },
    { imagen: "../imagenes/isla.jpg", sonido: "../audios/i.mp3" }
  ],
  O: [
    { imagen: "../imagenes/oso.jpg", sonido: "../audios/o.mp3" },
    { imagen: "../imagenes/oveja.jpg", sonido: "../audios/o.mp3" },
    { imagen: "../imagenes/ojo.jpg", sonido: "../audios/o.mp3" },
    { imagen: "../imagenes/olla.jpg", sonido: "../audios/o.mp3" },
    { imagen: "../imagenes/ola.jpg", sonido: "../audios/o.mp3" }
  ],
  U: [
    { imagen: "../imagenes/uva.jpg", sonido: "../audios/u.mp3" },
    { imagen: "../imagenes/uña.jpg", sonido: "../audios/u.mp3" },
    { imagen: "../imagenes/uno.jpg", sonido: "../audios/u.mp3" },
    { imagen: "../imagenes/unicornio.jpg", sonido: "../audios/u.mp3" },
    { imagen: "../imagenes/universo.jpg", sonido: "../audios/u.mp3" }
  ]
};

function mostrarSeleccionVocal() {
  contenedorIntro.style.display = "none";
  contenedorVocales.style.display = "block";
}

function seleccionarVocal(vocal) {
  vocalSeleccionada = vocal;
  ejercicios = datosVocales[vocal];
  indiceActual = 0;
  respuestasCorrectas = 0;
  contenedorVocales.style.display = "none";
  contenedorEjercicio.style.display = "block";
  mostrarEjercicio();
}

function mostrarEjercicio() {
  const ejercicio = ejercicios[indiceActual];
  imgEjercicio.src = ejercicio.imagen;
  letraElemento.textContent = vocalSeleccionada;
  progreso.textContent = `Ejercicio ${indiceActual + 1} de ${ejercicios.length}`;
  feedback.textContent = "";
}

function reproducirSonido() {
  const sonido = ejercicios[indiceActual].sonido;
  audioVocal.src = sonido;
  audioVocal.play();
}

function responder(correcto) {
  if (correcto) {
    respuestasCorrectas++;
    mostrarConfeti();
    feedback.textContent = "¡Muy bien! 🎉";
    feedback.style.color = "#00cc66";
    setTimeout(() => {
      indiceActual++;
      if (indiceActual < ejercicios.length) {
        mostrarEjercicio();
      } else {
        finalizarVocal();
      }
    }, 1200);
  } else {
    feedback.innerHTML = `
      ¡Ups! Inténtalo de nuevo 🙈<br>
      <button class="btn-siguiente" onclick="continuarEjercicio()">Siguiente ejercicio ➡️</button>
    `;
    feedback.style.color = "#ff3333";
  }
}

function continuarEjercicio() {
  indiceActual++;
  if (indiceActual < ejercicios.length) {
    mostrarEjercicio();
  } else {
    finalizarVocal();
  }
}

function finalizarVocal() {
  let mensaje = respuestasCorrectas === ejercicios.length
    ? "¡Excelente! ¡Hiciste todos bien! 🎉👏"
    : respuestasCorrectas >= 3
    ? `¡Muy bien! Acertaste ${respuestasCorrectas} de ${ejercicios.length} 👌`
    : `¡Ánimo! Acertaste ${respuestasCorrectas} de ${ejercicios.length}. ¡Sigue practicando! 💪`;

  Swal.fire({
    title: `¡Completaste la vocal ${vocalSeleccionada}!`,
    html: `<p style="font-size: 22px;">${mensaje}</p><p>¿Quieres practicar otra vocal?</p>`,
    icon: "success",
    confirmButtonText: "Sí, volver al menú",
    confirmButtonColor: "#00bfff"
  }).then(() => location.reload());
}

function mostrarConfeti() {
  confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
}
