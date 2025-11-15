let bloquesCorrectos = []; // almacena los bloques correctos
let errores = 0;           // contador de errores
let juegoActivo = true;    // controla si se puede seguir jugando

// Generar la matriz
function generarMatriz(n) {
    const container = document.getElementById("matrixContainer");
    container.innerHTML = ""; // limpiar matriz anterior
    bloquesCorrectos = [];
    errores = 0;
    juegoActivo = true;

    for (let i = 0; i < n; i++) {
        const row = document.createElement("div");
        row.classList.add("demo");
        for (let j = 0; j < n; j++) {
            const cell = document.createElement("div");
            cell.classList.add("content");

            // Listener para descubrir el bloque
            cell.addEventListener("click", () => {
                if (!juegoActivo) return; // si juego terminado, no hacer nada

                // Si el bloque ya se descubrió, no hacer nada
                if (cell.classList.contains("selected")) return;

                if (bloquesCorrectos.includes(cell)) {
                    // Bloque correcto
                    cell.classList.remove("hidden");
                    cell.classList.add("selected");
                    checkWin();
                } else {
                    // Bloque incorrecto
                    errores++;
                    cell.style.backgroundColor = "red"; // rojo temporal
                    setTimeout(() => {
                        if (!cell.classList.contains("selected")) {
                            cell.style.backgroundColor = "rgb(49, 50, 95)";
                        }
                    }, 1000);

                    if (errores >= 3) {
                        alert("¡Has perdido! Cometiste 3 errores.");
                        juegoActivo = false;
                        // Mostrar todos los bloques correctos
                        bloquesCorrectos.forEach(b => b.classList.remove("hidden", "show-temporary"));
                    }
                }
            });

            row.appendChild(cell);
        }
        container.appendChild(row);
    }
    return container;
}

// Seleccionar bloques aleatorios y mostrarlos temporalmente
function seleccionarBloquesAleatorios(container, cantidad) {
    const bloques = Array.from(container.querySelectorAll(".content"));

    // Limpiar selección previa
    bloques.forEach(b => {
        b.classList.remove("selected", "hidden", "show-temporary");
        b.style.backgroundColor = "";
    });

    if (cantidad > bloques.length) {
        alert("La cantidad supera el número total de bloques.");
        return [];
    }

    const seleccionados = [];

    while (seleccionados.length < cantidad) {
        const randomIndex = Math.floor(Math.random() * bloques.length);
        const bloque = bloques[randomIndex];
        if (!seleccionados.includes(bloque)) {
            seleccionados.push(bloque);
        }
    }

    bloquesCorrectos = seleccionados;

    // Mostrar temporalmente
    seleccionados.forEach(b => b.classList.add("show-temporary"));

    // Después de 5 segundos ocultar
    setTimeout(() => {
        seleccionados.forEach(b => {
            b.classList.remove("show-temporary");
            b.classList.add("hidden");
        });
    }, 5000);

    return seleccionados;
}

// Verificar si ganó
function checkWin() {
    const ocultos = bloquesCorrectos.filter(b => b.classList.contains("hidden"));
    if (ocultos.length === 0 && juegoActivo) {
        alert("¡Felicidades! Has encontrado todos los bloques correctos.");
        juegoActivo = false;
    }
}

// Botón integrado
document.getElementById("generateAssign").addEventListener("click", () => {
    const n = parseInt(document.getElementById("dimension").value);
    const cantidad = parseInt(document.getElementById("bloque").value);
    const container = generarMatriz(n);
    seleccionarBloquesAleatorios(container, cantidad);
});
