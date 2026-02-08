
let resumenAbierto = null; // Película cuyo resumen está abierto
let resumenGuardado = {};  // Guarda el texto del resumen para no recargarlo

function cargarResumen(pelicula) {
    const contenedor = document.getElementById(`resumen-${pelicula}`);

    // Toggle: si das clic en la misma película, se cierra
    if (resumenAbierto === pelicula) {
        contenedor.innerHTML = '';
        resumenAbierto = null;
        return;
    }

    // Cerrar resumen anterior
    if (resumenAbierto) {
        const anterior = document.getElementById(`resumen-${resumenAbierto}`);
        anterior.innerHTML = '';
    }

    // Si ya se cargó antes, no recargar
    contenedor.innerText = resumenGuardado[pelicula];
    if (resumenGuardado[pelicula]) {
        resumenAbierto = pelicula;
        return;
    }

    // Cargar el resumen desde el TXT
    const xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
        if (this.readyState === 4) {
            if (this.status === 200) {
                contenedor.innerText = this.responseText;
                resumenGuardado[pelicula] = this.responseText; // guardar
            } else {
                contenedor.innerText = "Resumen no disponible.";
            }
        }
    };
    xhr.open("GET", `resumenes/${pelicula}.txt`, true);
    xhr.send();

    resumenAbierto = pelicula;
}

function comentar(pelicula) {
    const input = document.getElementById(`comentario-${pelicula}`);
    const contenedor = document.getElementById(`resumen-${pelicula}`);

    if (input.value.trim() === "") return;

    const comentario = document.createElement("div");
    comentario.className = "comentario";
    comentario.innerText = input.value;

    contenedor.appendChild(comentario);               
    input.value = "";
}

