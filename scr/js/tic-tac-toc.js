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

/* Botones */
const BTsonido = document.getElementById("BTsonido");
const reset = document.getElementById("reset");
const BTpvp = document.getElementById("BTpvp");
const BTPvAI = document.getElementById("BTPvAI");

/*  elementos propios del js */
let comprobante = ["", "", "", "", "", "", "", "", ""];
let vasios = [];
let turno = true;
let Endgame = false;
const texGanador = document.createElement("h3");

/*  constante para definir la victoria de un jugador */
const Victoria = [
  [0,1,2],[3,4,5],[6,7,8],[0,3,6],
  [1,4,7],[2,5,8],[0,4,8],[2,4,6]          
];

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

  if (ganador) {
    texGanador.textContent = `¡Ganó el jugador ${ganador === "x" ? "1" : "2"}! `;
    Resultado.innerHTML = "";
    Resultado.appendChild(texGanador);

     /* Mostrar ícono del ganador */
    const iconoGanador = document.createElement("img");
    iconoGanador.src = Fdirecion;
    iconoGanador.style.height = "50px";
    Resultado.appendChild(iconoGanador);
  } else if (!comprobante.includes("")) {
    texGanador.textContent = "¡Empate!";
    Resultado.innerHTML = "";
    Resultado.appendChild(texGanador);
    Endgame = true;
  }
}

BTpvp.addEventListener('click',
  
)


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








/* for (let i = 0; i < espacios.length; i++) { // recorre la lista espacios
        if (espacios[i] === "") {
            vasios.push(i) // ingresa las posiciones libres en la lista vacia
        }
       }
    if (jugador == false && vasios.length > 0) {
        console.log(vasios);
        let aleatorio = Math.floor(Math.random() * vasios.length) //crea un numero aleatorio entre cero y la cantidad de posiciones vacias
        console.log(aleatorio);
        const elementoAleatorio = vasios[aleatorio]; // guarda la posicion aleatoria
        setTimeout(() => {
           celdasDom[elementoAleatorio].textContent = "O" // cambia el contenido de la celda aleatoria
        }, 500);
        espacios[elementoAleatorio] = "O"
        jugador = true */