const intro = document.getElementById("intro");
const selector = document.getElementById("seleccion-sonidos");
const ejercicioCont = document.getElementById("ejercicio");
const progreso = document.getElementById("progreso");
const imgEjercicio = document.getElementById("img-ejercicio");
const letraElemento = document.getElementById("letra-sonido");
const feedback = document.getElementById("feedback");
const audio = document.getElementById("audio-sonido");

let datosSonidos = {
  P: [ 
       { imagen: "../imagenes/pato.jpg", sonido: "../audios/p.mp3" },
       { imagen: "../imagenes/pelota.jpg", sonido: "../audios/p.mp3" },
       { imagen: "../imagenes/pastel.jpg", sonido: "../audios/p.mp3" },
       { imagen: "../imagenes/payaso.jpg", sonido: "../audios/p.mp3" },
       { imagen: "../imagenes/paleta.jpg", sonido: "../audios/p.mp3" },
     ],
  B: [ 
       { imagen: "../imagenes/botas.jpg", sonido: "../audios/b.mp3" },
       { imagen: "../imagenes/buho.jpg", sonido: "../audios/b.mp3" },
       { imagen: "../imagenes/barco.jpg", sonido: "../audios/b.mp3" },
       { imagen: "../imagenes/ballena.jpg", sonido: "../audios/b.mp3" },
       { imagen: "../imagenes/bici.jpg", sonido: "../audios/b.mp3" },
   ],
  T: [ 
       { imagen: "../imagenes/taza.jpg", sonido: "../audios/t.mp3" },
       { imagen: "../imagenes/taco.jpg", sonido: "../audios/t.mp3" },
       { imagen: "../imagenes/tambor.jpg", sonido: "../audios/t.mp3" },
       { imagen: "../imagenes/tenedor.jpg", sonido: "../audios/t.mp3" },
       { imagen: "../imagenes/tigre.jpg", sonido: "../audios/t.mp3" },
      ],
  D: [ 
        { imagen: "../imagenes/dados.jpg", sonido: "../audios/d.mp3" },
        { imagen: "../imagenes/diente.jpg", sonido: "../audios/d.mp3" },
        { imagen: "../imagenes/dedo.jpg", sonido: "../audios/d.mp3" },
        { imagen: "../imagenes/dona.jpg", sonido: "../audios/d.mp3" },
        { imagen: "../imagenes/delfin.jpg", sonido: "../audios/d.mp3" },
       ],

  K: [ 
        { imagen: "../imagenes/kiwi.jpg", sonido: "../audios/k.mp3" },
        { imagen: "../imagenes/ketchup.jpg", sonido: "../audios/k.mp3" },
        { imagen: "../imagenes/Kayac.jpg", sonido: "../audios/k.mp3" },
        { imagen: "../imagenes/koala.jpg", sonido: "../audios/k.mp3" },
        { imagen: "../imagenes/kiosco.jpg", sonido: "../audios/k.mp3" },
       ],

  G: [ 
        { imagen: "../imagenes/gato.jpg", sonido: "../audios/g.mp3" },
        { imagen: "../imagenes/galleta.jpg", sonido: "../audios/g.mp3" },
        { imagen: "../imagenes/gallo.jpg", sonido: "../audios/g.mp3" },
        { imagen: "../imagenes/guante.jpg", sonido: "../audios/g.mp3" },
        { imagen: "../imagenes/guitarra.jpg", sonido: "../audios/g.mp3" },
       ],
  
  // puedes agregar aquí fricativos, nasales, etc.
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
