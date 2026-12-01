emailjs.init("um93pY0wuGH-Ahwfk");

document.addEventListener("DOMContentLoaded", () => {
    const formContacto = document.getElementById("form-contacto");
    if (!formContacto) return;

    const btnEnviar = document.getElementById("btn-enviar");

    formContacto.addEventListener("submit", function (e) {
        e.preventDefault();

        // Lee el carrito activo o el pedido recién finalizado desde js.js
        const carritoActivo = JSON.parse(localStorage.getItem("carritoSweetBox")) || [];
        const ultimoPedido = JSON.parse(localStorage.getItem("ultimoPedidoSweetBox")) || [];
        const pedidoParaMostrar = carritoActivo.length > 0 ? carritoActivo : ultimoPedido;

        // Suma el total de cada caja agregada
        const sumaTotal = pedidoParaMostrar.reduce((acc, producto) => {
            return acc + (Number(producto.total) || 0);
        }, 0);

        const textoPrecio = sumaTotal > 0 
            ? `S/ ${sumaTotal.toFixed(2)}` 
            : "Sin pedido activo (Consulta general)";

        const datos = {
            to_name: document.getElementById("nombre").value.trim(),
            to_email: document.getElementById("correo").value.trim(),
            telefono: document.getElementById("telefono").value.trim(),
            total_pedido: textoPrecio,
            mensaje: document.getElementById("mensaje").value.trim()
        };

        btnEnviar.disabled = true;
        btnEnviar.textContent = "Enviando...";

        emailjs.send("service_uts1iw1", "template_rq2x29j", datos)
            .then(() => {
                alert(`¡Gracias ${datos.to_name}! Hemos enviado la confirmación (${textoPrecio}) a tu correo: ${datos.to_email}`);
                localStorage.removeItem("ultimoPedidoSweetBox");
                formContacto.reset();
            })
            .catch((error) => {
                console.error("Error de envío:", error);
                alert("No se pudo enviar el correo. Verifica tu conexión a internet o los IDs de los campos en contacto.html.");
            })
            .finally(() => {
                btnEnviar.disabled = false;
                btnEnviar.textContent = "Enviar";
            });
    });
});