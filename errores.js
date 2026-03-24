let historial = [];

function determinarOperacion(num1, num2, operacion) {

    if (num1 === "" || num2 === "") {
        throw "Los campos no pueden estar vacíos";
    }

    // Validar que si sean números
    if (isNaN(num1) || isNaN(num2)) {
        throw "Los valores deben ser numéricos";
    }

    if (operacion === "") {
        throw "Debes seleccionar una operación";
    }

    num1 = Number(num1);
    num2 = Number(num2);

    let resultado;

    switch (operacion) {
        case "suma":
            resultado = num1 + num2;
            break;
        case "resta":
            resultado = num1 - num2;
            break;
        case "multiplicacion":
            resultado = num1 * num2;
            break;
        case "division":
            if (num2 === 0) {
                throw "No se puede dividir entre 0";
            }
            resultado = num1 / num2;
            break;
        default:
            throw "Operación inválida";
    }

    return resultado;
}

function ejecutarOperacion() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let operacion = document.getElementById("operacion").value;

    let resultadoElemento = document.getElementById("resultado");


    try {
        let resultado = determinarOperacion(num1, num2, operacion);

        historial.push(num1 + " " + operacion + " " + num2 + " = " + resultado);
        document.getElementById("historial").innerHTML = historial.join("<br>");

        resultadoElemento.innerText = "Resultado: " + resultado;
        resultadoElemento.style.color = "green";


    } catch (error) {
        resultadoElemento.innerText = "Error: " + error;
        resultadoElemento.style.color = "red";

        console.error(error);
        

    } finally {
        console.log("La operación ha finalizado");
    }
}