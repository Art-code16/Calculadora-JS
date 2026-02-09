function digitar(caractere) {
    let visor = document.getElementById("visor");
    if (visor.value == "0") {
        visor.value = caractere;
    } else {
        visor.value = visor.value + caractere;
    }
}

function limpar() {
    document.getElementById("visor").value = "0";
}

function calcular() {
    let visor = document.getElementById("visor");
    let resultado = eval(visor.value);
    if (resultado == Infinity ) {
        resultado = 0;
    }
    visor.value = resultado;
}