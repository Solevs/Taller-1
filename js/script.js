

//PROBLEMA 1: Boletería Parque de Diversiones
function calcularEntrada(inputId, resultadoId) {
    const edad = parseInt(document.getElementById(inputId).value);
    const resultado = document.getElementById(resultadoId);
    let precio = "";

    if (isNaN(edad) || edad < 0) {
        precio = "Edad inválida";
        resultado.style.color = "red";
    } else {
        resultado.style.color = "#27ae60";
        if (edad < 4) precio = "Entrada Gratis";
        else if (edad <= 8) precio = "Costo: $2";
        else if (edad <= 16) precio = "Costo: $5";
        else if (edad <= 35) precio = "Costo: $7";
        else precio = "Costo: $10";
    }
    resultado.textContent = precio;
}


//PROBLEMA 2: CATEGORÍA DE EMPLEADOS
function calcularCategoria(codigoId, resultadoId) {
    const codigo = document.getElementById(codigoId).value;
    const resultado = document.getElementById(resultadoId);

    if (codigo.length !== 3 || isNaN(codigo)) {
        resultado.textContent = "El código debe ser de 3 cifras.";
        resultado.style.color = "red";
        return;
    }
    resultado.style.color = "#27ae60";

    
    const pares = codigo.split('').map(Number).filter(n => n % 2 === 0).length;
    
    const categorias = {
        3: "Director General",
        2: "Directivo",
        1: "Staff",
        0: "Seguridad"
    };

    resultado.textContent = `Categoría: ${categorias[pares]}`;
}


//PROBLEMA 3: PENDIENTE DE UNA RECTA
function calcularPendiente(x1Id, y1Id, x2Id, y2Id, resultadoId) {
    const x1 = parseFloat(document.getElementById(x1Id).value);
    const y1 = parseFloat(document.getElementById(y1Id).value);
    const x2 = parseFloat(document.getElementById(x2Id).value);
    const y2 = parseFloat(document.getElementById(y2Id).value);
    const resultado = document.getElementById(resultadoId);

    if ([x1, y1, x2, y2].some(isNaN)) {
        resultado.textContent = "Faltan coordenadas.";
        resultado.style.color = "red";
    } else if (x2 === x1) {
        resultado.textContent = "Pendiente indefinida (división por 0).";
        resultado.style.color = "orange";
    } else {
        resultado.style.color = "#27ae60";
        const m = (y2 - y1) / (x2 - x1);
        resultado.textContent = `Pendiente (m) = ${m.toFixed(2)}`;
    }
}


//PROBLEMA 4: CLIMA 

function calcularClima(tempId, humId, resultadoId) {
    const temp = parseFloat(document.getElementById(tempId).value);
    const hum = parseFloat(document.getElementById(humId).value);
    const resultado = document.getElementById(resultadoId);
    let mensaje = "";

    if (isNaN(temp) || isNaN(hum)) {
        mensaje = "Verifique los datos.";
        resultado.style.color = "red";
    } else {
        resultado.style.color = "#27ae60";
        if (temp < 10) mensaje = "Clima frío";
        else if (temp <= 25) mensaje = (hum < 60) ? "Clima templado y seco" : "Clima templado y húmedo";
        else if (temp <= 35) mensaje = "Clima cálido";
        else mensaje = "Clima caluroso extremo, hidrátate";
    }
    resultado.textContent = mensaje;
}