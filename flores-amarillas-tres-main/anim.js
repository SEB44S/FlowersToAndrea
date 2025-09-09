// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Querida andrea", time: 7 },
  { text: "Queria agradecerte por todo", time: 10 },
  { text: "Por tu gran amistad.", time: 14 },
  { text: "Por todo lo que hemos pasado", time: 20 },
  { text: "Y por siempre estar ahi para mi", time: 25 },
  { text: "Aunque estemos lejos y no puedo regalarte algo.", time: 28 },
  { text: "Queria al menos hacerte un detalle", time: 35 },
  { text: "Para agradecerte todo lo que haz hecho por mi", time: 40 },
  { text: "Queria decirte que te quiero mucho", time: 44 },
  { text: "Y que quiero que siempre estes bien", time: 48 },
  { text: "Que estes feliz y estable", time: 54 },
  { text: "Querida andrea", time: 60 },
  { text: "Queria agradecerte por todo", time: 66 },
  { text: "Por tu gran amistad", time: 70 },
  { text: "Por todo lo que hemos pasado", time: 75 },
  { text: "Y por siempre estar ahi para mi", time: 81 },
  { text: "Aunque estemos lejos y no puedo regalarte algo", time: 98 },
  { text: "Queria al menos hacerte un detalle", time: 105 },
  { text: "Para agradecerte todo lo que haz hecho por mi", time: 110 },
  { text: "Queria decirte que te quiero mucho", time: 114 },
  { text: "Y que quiero que siempre este bien", time: 119 },
  { text: "Que estes feliz y estable", time: 125 },
];


// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.8; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.style.color =   "rgba(204, 9, 110, 1)";
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);