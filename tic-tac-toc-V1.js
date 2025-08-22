/* Las variables y constantes */

/* sonidos  */
const Ssumit1 = document.getElementById("Ssumit1")
const Ssumit2 = document.getElementById("Ssumit2")
const StogleON = document.getElementById("StogleON")
const StogleOFF = document.getElementById("StogleOFF")
const Mfondo = document.getElementById("Mfondo")
/* contenedores */
const lista = [...document.getElementsByClassName("seccion")]
const Resultado =document.getElementById("Resultado")
let seccion = document.getElementsByClassName("seccion");
/* botones */
const BTsonido = document.getElementById("BTsonido");
const reset = document.getElementById("reset");
/* elementos propios del js */
let comprobante = ["", "", "", "", "", "", "", "", ""];
let vacios =[];
let turno=true;
let Endgame=false;
const texGanador = document.createElement("h3");
/* constante para definir la victoria de un jugador */
const Victoria=[
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

/* For para recorrer el array lista */
for (let index = 0; index < lista.length; index++) {
    
    lista[index].addEventListener('click', function(){

        if (turno===true && comprobante [index] == "") {
            /* lineas para crear la imagen ficha */
            const RedRing = document.createElement("img");
            RedRing.src = "scr/imagenes/RedStarRing.webp"
            RedRing.style.height = "70px"
            seccion[index].appendChild(RedRing)
            Ssumit1.play()
            comprobante[index] = "x";
            turno= false
            const ganador = Rvictoria1();
              if (ganador) {
                texGanador.textContent="Gano El jugador" 
                Resultado.appendChild(texGanador) 
                Resultado.appendChild(RedRing)
                RedRing.style.height = "50px"
              }
        } else if (turno===false && comprobante [index] == "") {
           /* lineas para crear la imagen ficha */
            const PurpleRing = document.createElement("img");
            PurpleRing.src = "scr/imagenes/PurpleStarRing.webp"
            PurpleRing.style.height = "70px"
            seccion[index].appendChild(PurpleRing)
            Ssumit2.play()
            comprobante[index] = "O";
            turno=true
            const ganador = Rvictoria1();
              if (ganador) {
                texGanador.textContent="Gano El Jugador "
                Resultado.appendChild(texGanador) 
                Resultado.appendChild(PurpleRing)
                PurpleRing.style.height = "50px"
              }

        }
    });
}

/* esta funcion va a recorrer el la lista comprobante para revisar si un jugador a ganado
 lo hace al compararlo con el array Victoria y definiendo una variable llamada combo */
function Rvictoria1() {
   for (let combo of Victoria) {
    if (comprobante[combo[0]] !== "" && combo.every(i => comprobante[i] === comprobante[combo[0]])) {
      return comprobante[combo[0]]
    }

  }
  
  return null;
}


/* boton para resetear la pagina */
reset.addEventListener('click',function(Eliminar){

  lista.forEach(lista=> lista.innerHTML="")
    for (let cuenta = 0; cuenta < comprobante.length; cuenta++) {
      comprobante[cuenta] = ""}
      StogleON.play()
       Resultado.innerHTML=""
      turno=true
})

/* codigo del boton y funcionamiento del sonido....sacado del chatgpt con modificacion minima.... */
BTsonido.addEventListener("click", () => {
      if (Mfondo.paused) {
        Mfondo.play();
        StogleON.play()
        BTsonido.textContent = "⏸️"
      } else {
        Mfondo.pause();
        StogleOFF.play()
        BTsonido.textContent = "🔊"
      }
      
    });

