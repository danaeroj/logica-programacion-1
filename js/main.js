const inputNumeros = document.getElementById("inputNumeros");
const btnEnviar = document.getElementById("btnEnviar");

btnEnviar.addEventListener("click", function (event) {
    event.preventDefault();

    let numeros = inputNumeros.value;

    if (numeros.trim() === "") {
        alert("Por favor ingresa 3 números separados por espacio.");
        return;
    }

    // Usamos espacio
    let numerosArray = numeros.split(" ").map(num => Number(num.trim()));

    if (numerosArray.length !== 3) {
        alert("Debes ingresar exactamente 3 números.");
        return;
    }

    //Si ingresan algo que no es número
    if (numerosArray.some(isNaN)) {
        alert("Solo se permiten números.");
        return;
    }

    // Validar si los 3 son iguales
    if (numerosArray[0] === numerosArray[1] && numerosArray[1] === numerosArray[2]) {
        alert("Los números son iguales");
        return;
    }

    // Crear copias para no modificar el array original
    let MayorMenor = [...numerosArray].sort((a, b) => b - a);
    let MenorMayor = [...numerosArray].sort((a, b) => a - b);

    alert(
        "Mayor a menor: " + MayorMenor.join(" ") +
        "\nMenor a mayor: " + MenorMayor.join(" ")
    );
});

