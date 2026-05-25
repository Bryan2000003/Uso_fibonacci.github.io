document
.getElementById("btnCalcular")
.addEventListener("click", calcular);

function calcular(){

    let meses = parseInt(
        document.getElementById("meses").value
    );

    let resultado =
        document.getElementById("resultado");

    resultado.innerHTML = "";

    if(meses <= 0 || isNaN(meses)){

        resultado.innerHTML =
        "Ingrese un número válido";

        return;
    }

    let a = 0;
    let b = 1;
    let c;

    let total = 0;

    for(let i = 1; i <= meses; i++){

        resultado.innerHTML +=
        "<p>Mes "
        + i +
        ": "
        + b +
        " individuos</p>";

        total += b;

        c = a + b;

        a = b;

        b = c;
    }

    resultado.innerHTML +=
    "<hr><h3>Total acumulado: "
    + total +
    "</h3>";
}