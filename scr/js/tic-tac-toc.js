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
const marcadorPvP1 = document.getElementById("vitoriaPvP1");
const marcadorPvP2 = document.getElementById("vitoriaPvP2");

/* Botones */
const BTsonido = document.getElementById("BTsonido");
const reset = document.getElementById("reset");
const resetM = document.getElementById("resetM");

/*  elementos propios del js */
let comprobante = ["", "", "", "", "", "", "", "", ""];
let vasios = [];
let turno = true;
let Endgame = false;
const texGanador = document.createElement("h3");
let contadorPvP1 = 0;
let contadorPvP2 = 0;

/*  constante para definir la victoria de un jugador */
const Victoria = [
  [0,1,2],[3,4,5],[6,7,8],[0,3,6],
  [1,4,7],[2,5,8],[0,4,8],[2,4,6]          
];

/* Creo que el nombre lo deja claro, pero esta funcion actualisa los marcadores */
function actualizarMarcadores() {
  marcadorPvP1.textContent = contadorPvP1;
  marcadorPvP2.textContent = contadorPvP2;
}
/* esta fucion guardara los marcadores en lS(localStorage) */
function guardarMarcadores() {
  localStorage.setItem("marcadorPvP1", contadorPvP1);
  localStorage.setItem("marcadorPvP2", contadorPvP2);
}

/* esta fucion traera el valor de los marcadores en lS  */
function cargarMarcadores() {
  const p1 = localStorage.getItem("marcadorPvP1");
  const p2 = localStorage.getItem("marcadorPvP2");

  contadorPvP1 = p1 !== null ? parseInt(p1) : 0;
  contadorPvP2 = p2 !== null ? parseInt(p2) : 0;

  actualizarMarcadores();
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
  /* Muestra el texto de quioen gano */
  if (ganador) {
    texGanador.textContent = `¡Ganó el jugador ${ganador === "x" ? "1" : "2"}! `;
    Resultado.innerHTML = "";
    Resultado.appendChild(texGanador);

     /* Mostrar ícono del ganador */
    const iconoGanador = document.createElement("img");
    iconoGanador.src = Fdirecion;
    iconoGanador.style.height = "50px";
    Resultado.appendChild(iconoGanador);
      /* suma las victorias al marcador  */
      if (ganador === "x") {
        contadorPvP1++;
      } else if (ganador === "O") {
        contadorPvP2++;
      }

    actualizarMarcadores();
    guardarMarcadores();
  Endgame = true;

  } else if (!comprobante.includes("")) {
    texGanador.textContent = "¡Empate!";
    Resultado.innerHTML = "";
    Resultado.appendChild(texGanador);
    Endgame = true;
  }
}

/*  dar sonido a las seciones del juego */
lista.forEach((casilla, index) => {
  casilla.addEventListener('click', () => {
    if (Endgame || comprobante[index] !== "") return;

    if (turno) {
      jugarTurno(index, "x", "scr/imagenes/RedStarRing.webp", Ssumit1);
    } else {
      jugarTurno(index, "O", "scr/imagenes/PurpleStarRing.webp", Ssumit2);
    }

    turno = !turno;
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
/*  Botón para reiniciar el marcador PvP */
resetM.addEventListener("click", () => {
  contadorPvP1 = 0;
  contadorPvP2 = 0;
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
