let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del número secreto';
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
   let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez':'veces'}`);
         let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);

        } else {
       //el usuario  no acerto
       if (numeroUsuario > numeroSecreto) {
           asignarTextoElemento('p','El numero secreto es menor');
        } else {
           asignarTextoElemento('p','El numero secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
   //si ya sorteamos todos los numeros
      if (listaNumerosSorteados.length == numeroMaximo) {
          asignarTextoElemento('p','ya se sortearon todos los números posibles');
    } else {
        //si el numero generado esta incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
           return generarNumeroSecreto();
        } else {
           listaNumerosSorteados.push(numeroGenerado);
           return numeroGenerado;
        }
    }  
}

function  condicionesIniciales() {
     asignarTextoElemento('h1','juego del número secreto');
     asignarTextoElemento('p','indica un número del 1 al 10');
      numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //indicar numero de intervalo de números
    //generar numero aleatorio
    //inicialisar el número  intentos 
    condicionesIniciales();
    //deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');

}

condicionesIniciales();