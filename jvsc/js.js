document.addEventListener("DOMContentLoaded", function () {

    // OBTENEMOS TODOS LOS BOTONES DE SELECCIONAR PRODUCTO
    var botonesSeleccionar = document.querySelectorAll(".boton-producto");

    for (var p = 0; p < botonesSeleccionar.length; p++) {
        botonesSeleccionar[p].addEventListener("click", function (evento) {
            
            // EN ESTA PARTE PREVENIMOS LA NAVEGACION  INMEDIata
            var nombreProd = this.getAttribute("data-nombre");
            var precioProd = Number(this.getAttribute("data-precio"));

            if (nombreProd !== null && precioProd > 0) {
                evento.preventDefault();

                
                var nuevoProducto = {
                    detalles: [
                        { categoria: "Caja predefinida", nombre: nombreProd, precio: precioProd }
                    ],
                    mensaje: "Caja lista de catálogo",
                    total: precioProd
                };

                // LEEMOS LO GUARDADO 
                var datosExistentes = localStorage.getItem("carritoSweetBox");
                var carrito = [];

                if (datosExistentes !== null) {
                    carrito = JSON.parse(datosExistentes);
                }

                // AGREGAMOS EL PRODUCTO AL CARRITO
                carrito.push(nuevoProducto);

                // GUARDAMOS
                localStorage.setItem("carritoSweetBox", JSON.stringify(carrito));

                alert("¡Has añadido " + nombreProd + " a tu carrito!");

                // REDIRIGIMOS A LA PÁGINA DEL CARRITO PARA QUE SE VEA QUE SE AÑADIO
                window.location.href = "carrito.html";
            }
        });
    }




    var botonCalcular = document.getElementById("calcularPrecio");
    var botonAnadir = document.getElementById("añadir");

    if (botonCalcular !== null && botonAnadir !== null) {
        botonCalcular.addEventListener("click", function () {
            botonAnadir.style.display = "block";
        });
    }

    if (botonAnadir !== null) {
        botonAnadir.addEventListener("click", function () {

            if (typeof pedidoActual !== "undefined" && pedidoActual !== null) {

                var datosGuardados = localStorage.getItem("carritoSweetBox");
                var carrito = [];

                if (datosGuardados !== null) {
                    carrito = JSON.parse(datosGuardados);
                }

                carrito.push(pedidoActual);
                localStorage.setItem("carritoSweetBox", JSON.stringify(carrito));

                alert("¡Tu SweetBox se ha añadido al carrito!");
                window.location.href = "carrito.html";

            } else {
                alert("Por favor calcula el precio de tu SweetBox primero.");
            }

        });
    }


    

    var contenedor = document.getElementById("listaCarrito");

    if (contenedor !== null) {

        var datosCarrito = localStorage.getItem("carritoSweetBox");
        var carritoGuardado = [];

        if (datosCarrito !== null) {
            carritoGuardado = JSON.parse(datosCarrito);
        }

        function mostrarCarrito() {

            if (carritoGuardado.length === 0) {
                contenedor.innerHTML = '<div class="carrito-vacio" style="text-align: center; padding: 20px;">' +
                    '<p style="font-size: 18px; color: #382f2f;">TU CARRITO ESTÁ VACÍO ACTUALMENTE.</p><br>' +
                    '<a href="personaliza.html" style="text-decoration: none; background: #d47a8c; color: white; padding: 10px 20px; border-radius: 20px; font-weight: bold; display: inline-block;">ARMA TU SWEETBOX</a>' +
                    '</div>';
                return;
            }

            var html = "";
            var totalGeneral = 0;

            for (var i = 0; i < carritoGuardado.length; i++) {

                var producto = carritoGuardado[i];
                totalGeneral = totalGeneral + producto.total;

                html = html + '<div class="tarjeta-carrito" style="border-bottom: 1px solid #eee; padding-bottom: 15px; margin-bottom: 15px;">';
                html = html + '<div class="encabezado-tarjeta" style="display: flex; justify-content: space-between; align-items: center;">';
                html = html + '<h3>SweetBox #' + (i + 1) + '</h3>';
                html = html + '<button class="btn-eliminar" data-index="' + i + '" style="background: #b85f73; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Eliminar</button>';
                html = html + '</div>';

                html = html + '<ul class="lista-detalles" style="list-style: none; padding: 0;">';

                for (var j = 0; j < producto.detalles.length; j++) {
                    var item = producto.detalles[j];
                    html = html + '<li style="display: flex; justify-content: space-between; margin: 5px 0;">';
                    html = html + '<span>' + item.categoria + ': ' + item.nombre + '</span>';
                    html = html + '<strong>S/ ' + item.precio.toFixed(2) + '</strong>';
                    html = html + '</li>';
                }

                html = html + '</ul>';

                html = html + '<div class="mensaje-pedido" style="margin: 10px 0; font-style: italic;">';
                html = html + '<strong>Mensaje:</strong> ' + producto.mensaje;
                html = html + '</div>';

                html = html + '<div class="subtotal-caja" style="text-align: right; color: #d47a8c;">';
                html = html + '<span>Subtotal caja: </span>';
                html = html + '<strong>S/ ' + producto.total.toFixed(2) + '</strong>';
                html = html + '</div>';

                html = html + '</div>';
            }

            html = html + '<div class="resumen-total" style="text-align: center; margin-top: 20px;">';
            html = html + '<h3>TOTAL A PAGAR</h3>';
            html = html + '<h2 style="color: #d47a8c;">S/ ' + totalGeneral.toFixed(2) + '</h2><br>';
            html = html + '<button type="button" id="btnComprar" class="btn-comprar" style="background: #d47a8c; color: white; border: none; padding: 12px 25px; border-radius: 20px; font-weight: bold; cursor: pointer;">Finalizar Compra</button>';
            html = html + '</div>';

            contenedor.innerHTML = html;

            var botonesEliminar = document.querySelectorAll(".btn-eliminar");
            for (var k = 0; k < botonesEliminar.length; k++) {
                botonesEliminar[k].addEventListener("click", function () {
                    var pos = this.getAttribute("data-index");
                    carritoGuardado.splice(pos, 1);
                    localStorage.setItem("carritoSweetBox", JSON.stringify(carritoGuardado));
                    mostrarCarrito();
                });
            }

            var btnComprar = document.getElementById("btnComprar");
            if (btnComprar !== null) {
                btnComprar.addEventListener("click", function () {
                    alert("¡Gracias por tu compra! Tu pedido en SweetBox ha sido recibido.");
                    localStorage.removeItem("carritoSweetBox");
                    carritoGuardado = [];
                    mostrarCarrito();
                });
            }
        }

        mostrarCarrito();
    }

});