/* Las variables y constantes */
/*  Sonidos del documento */
const Ssumit1 = document.getElementById("Ssumit1");
const Ssumit2 = document.getElementById("Ssumit2");
const StogleON = document.getElementById("StogleON");
const StogleOFF = document.getElementById("StogleOFF");
const Mfondo = document.getElementById("Mfondo");

/* Contenedores */
const lista = [...document.getElementsByClassName("seccion")];
const Resultado = document.getElementById("Resultado");
const marcadorPvAI1 = document.getElementById("vitoriaPvAI1");
const marcadorPvAI2 = document.getElementById("vitoriaPvAI2");

/* Botones */
const BTsonido = document.getElementById("BTsonido");
const reset = document.getElementById("reset");

/*  elementos propios del js */
let comprobante = ["", "", "", "", "", "", "", "", ""];
let turno = true;
let Endgame = false;
const texGanador = document.createElement("h3");
let contadorJugador = 0;
let contadorIA = 0;

/*  constante para definir la victoria de un jugador */
const Victoria = [
  [0,1,2],[3,4,5],[6,7,8],[0,3,6],
  [1,4,7],[2,5,8],[0,4,8],[2,4,6]          
];
/* Creo que el nombre lo deja claro, pero esta funcion actualisa los marcadores */
function actualizarMarcadores() {
  marcadorPvAI1.textContent = contadorJugador;
  marcadorPvAI2.textContent = contadorIA;
}
/* esta fucion guardara los marcadores en lS(localStorage) */
function guardarMarcadores() {
  localStorage.setItem("marcadorPvAI1", contadorJugador);
  localStorage.setItem("marcadorPvAI2", contadorIA);
}
/* esta fucion traera el valor de los marcadores en lS  */
function cargarMarcadores() {
  const jugador = localStorage.getItem("marcadorPvAI1");
  const ia = localStorage.getItem("marcadorPvAI2");

  contadorJugador = jugador !== null ? parseInt(jugador) : 0;
  contadorIA = ia !== null ? parseInt(ia) : 0;
}
/*  Función para verificar victoria */
function verificarVictoria() {
  for (let combo of Victoria) {
    const [a, b, c] = combo;
    if (comprobante[a] && comprobante[a] === comprobante[b] && comprobante[a] === comprobante[c]) {
      Endgame = true;
      return comprobante[a];
    }
  }
  return null;
}

/*  Función para jugar turno */
function jugarTurno(index, jugador, Fdirecion, sonido) {
  const ficha = document.createElement("img");
  ficha.src = Fdirecion;
  ficha.style.height = "70px";
  lista[index].appendChild(ficha);
  sonido.play();
  comprobante[index] = jugador;
  const ganador = verificarVictoria();
  
  if (ganador === "x") {
    texGanador.textContent = `¡GANASTE!, !Genial!`;
    Resultado.innerHTML = "";
    Resultado.appendChild(texGanador);

     /* Mostrar ícono del ganador */
    const iconoGanador = document.createElement("img");
    iconoGanador.src = Fdirecion;
    iconoGanador.style.height = "50px";
    Resultado.appendChild(iconoGanador);
    contadorJugador++;
    actualizarMarcadores();
    guardarMarcadores();
    Endgame = true
  } else if (!comprobante.includes("")) {
    texGanador.textContent = "Empate!!!...enserio?!";
    Resultado.innerHTML = "";
    Resultado.appendChild(texGanador);
    Endgame = true;
  } else {
    setTimeout(() => {
      pcPlays("scr/imagenes/PurpleStarRing.webp",Ssumit2);
    },300);
  }
}

function pcPlays(Fdirecion, sonido) {
  /* que hacer al final del juego  */
  if (Endgame) return;

  let vacias = comprobante
  .map((val,idx) => val === ""? idx : null)
  .filter(idx => idx !== null);

  if (vacias.length === 0) return;

  const randomIndex = vacias[Math.floor(Math.random() * vacias.length)];
  const ficha = document.createElement("img");
  ficha.src = Fdirecion;
  ficha.style.height = "70px";
  lista[randomIndex].appendChild(ficha);
  sonido.play();
  comprobante[randomIndex] = "o";

  const ganador = verificarVictoria();
  /* que hacer en caso de que la IA gane(no es que 
      valla a pasar seguido) */
  if (ganador ==="o") {
    texGanador.textContent = `¡Ganó la IA!...valla..`;
    Resultado.innerHTML = "";
    Resultado.appendChild(texGanador);

    const iconoGanador = document.createElement("img");
    iconoGanador.src = Fdirecion;
    iconoGanador.style.height = "50px";
    Resultado.appendChild(iconoGanador);
    contadorIA++;
    actualizarMarcadores();
    guardarMarcadores();
    Endgame = true;
  } else if (!comprobante.includes("")){
    texGanador.textContent = "Empate!!!...enserio?!";
    Resultado.innerHTML = "";
    Resultado.appendChild(texGanador);
    Endgame = true;
  }
}
  
/* enviar parametros  */
lista.forEach((casilla, index) => {
  casilla.addEventListener('click', () => {
    if (Endgame || comprobante[index] !== "") return;

    jugarTurno(index, "x", "scr/imagenes/RedStarRing.webp", Ssumit1);
  });
});

/*  Botón para reiniciar el juego */
reset.addEventListener('click', () => {
  lista.forEach(casilla => casilla.innerHTML = "");
  comprobante = ["", "", "", "", "", "", "", "", ""];
  Resultado.innerHTML = "";
  turno = true;
  Endgame = false;
  StogleON.play();
});
/*  Botón para reiniciar el marcador PvAI */
resetM.addEventListener("click", () => {
  contadorJugador = 0;
  contadorIA = 0;
  actualizarMarcadores();
  guardarMarcadores();
  StogleON.play();
});

/* llamar a las funciones para mantener los cargadores al dia */
actualizarMarcadores();
cargarMarcadores();

/*  Botón de sonido */
BTsonido.addEventListener("click", () => {
  if (Mfondo.paused) {
    Mfondo.play();
    StogleON.play();
    BTsonido.textContent = "⏸️";
  } else {
    Mfondo.pause();
    StogleOFF.play();
    BTsonido.textContent = "🔊";
  }
});

/* tube que usar chat gpt para restruturar el orden del codigo y aydarme con 
detener el poder marcar casillas tras que alguien gane  */