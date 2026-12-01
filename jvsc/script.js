var pedidoActual = null;

// CARRUSEL
document.addEventListener("DOMContentLoaded", function () {
    const contenedor = document.querySelector(".contenedor-imagenes");
    const izquierda = document.querySelector(".izquierda");
    const derecha = document.querySelector(".derecha");
    const imagenes = document.querySelectorAll(".imagen-galeria");
    const indicadores = document.querySelectorAll(".indicador");

    if (contenedor && izquierda && derecha) {
        const total = indicadores.length;
        let indice = 0;
        let animando = false;

        function obtenerDesplazamiento() {
            const imagen = imagenes[0];
            const gap = parseFloat(getComputedStyle(contenedor).gap) || 0;
            return imagen.getBoundingClientRect().width + gap;
        }

        function actualizarIndicadores() {
            indicadores.forEach((bolita, i) => {
                bolita.classList.toggle("activo", i === indice);
            });
        }

        function irAImagen(numero) {
            if (animando) return;
            indice = numero;
            animando = true;

            contenedor.scrollTo({
                left: indice * obtenerDesplazamiento(),
                behavior: "smooth"
            });

            actualizarIndicadores();

            setTimeout(() => {
                animando = false;
            }, 900);
        }

        derecha.addEventListener("click", function () {
            if (animando) return;
            if (indice < total - 1) {
                irAImagen(indice + 1);
            } else {
                animando = true;
                contenedor.scrollTo({
                    left: total * obtenerDesplazamiento(),
                    behavior: "smooth"
                });

                setTimeout(() => {
                    contenedor.scrollLeft = 0;
                    indice = 0;
                    actualizarIndicadores();
                    animando = false;
                }, 900);
            }
        });

        izquierda.addEventListener("click", function () {
            if (animando) return;
            if (indice > 0) {
                irAImagen(indice - 1);
            } else {
                irAImagen(total - 1);
            }
        });

        indicadores.forEach((bolita, i) => {
            bolita.addEventListener("click", function () {
                irAImagen(i);
            });
        });
    }
});

// COTIZACION
document.addEventListener("DOMContentLoaded", function () {
    const boton = document.getElementById("calcularPrecio");
    const resultado = document.getElementById("cotizacionResultado");

    if (boton) {
        boton.addEventListener("click", function () {
            let total = 0;
            let detalles = [];

            function agregarPrecio(input, categoria) {
                const span = input.parentElement.querySelector("span");
                const nombre = span.textContent.trim();
                const precio = Number(span.dataset.precios);

                total += precio;
                detalles.push({
                    categoria: categoria,
                    nombre: nombre,
                    precio: precio
                });
            }

            const tamano = document.querySelector('input[name="tamano"]:checked');
            if (!tamano) {
                alert("Selecciona el tamaño de tu caja.");
                return;
            }
            agregarPrecio(tamano, "Tamaño");

            const dulces = document.querySelectorAll('input[name="dulces"]:checked');
            dulces.forEach(input => agregarPrecio(input, "Dulce"));

            const decoracion = document.querySelector('input[name="decoracion"]:checked');
            if (!decoracion) {
                alert("Selecciona una decoración.");
                return;
            }
            agregarPrecio(decoracion, "Decoración");

            const extras = document.querySelectorAll('input[name="extras"]:checked');
            extras.forEach(input => agregarPrecio(input, "Extra"));

            const mensaje = document.querySelector("textarea").value.trim();

            const entrega = document.querySelector('input[name="entrega"]:checked');
            if (!entrega) {
                alert("Selecciona el tipo de entrega.");
                return;
            }
            agregarPrecio(entrega, "Entrega");

            pedidoActual = {
                detalles: detalles,
                mensaje: mensaje || "Sin mensaje",
                total: total
            };

            let html = `
                <div class="detalle-cotizacion">
                    <h3>Tu cotización SweetBox</h3>
                    <p>Resumen de tu pedido:</p>
                    <div class="lista-precios">
            `;

            detalles.forEach(item => {
                html += `
                    <div class="fila-precio">
                        <span>${item.categoria}: ${item.nombre}</span>
                        <strong>S/ ${item.precio.toFixed(2)}</strong>
                    </div>
                `;
            });

            const mensajeSeguro = mensaje.replace(/[&<>"']/g, c => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[c]);

            html += `
                    </div>
                    <div class="mensaje-cotizacion">
                        <strong>Mensaje personalizado:</strong>
                        <p>${mensajeSeguro || "Sin mensaje"}</p>
                    </div>
                    <div class="total-cotizacion">
                        <h3>TOTAL DE TU SWEETBOX</h3>
                        <h2>S/ ${total.toFixed(2)}</h2>
                    </div>
                </div>
            `;

            resultado.innerHTML = html;

            resultado.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });
        });
    }
});