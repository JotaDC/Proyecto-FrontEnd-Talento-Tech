function mostrarCarrito() {
    const listaCarrito = document.getElementById("lista-carrito");
    const carrito = obtenerCarrito();
    const filas = carrito.length
        ? carrito.map(producto => {
            const subtotal = producto.precio * producto.cantidad;

            return `
                <tr>
                   
                    <td>${producto.nombre}</td>
                    <td>${producto.cantidad}</td>
                    <td>$${producto.precio.toFixed(2)}</td>
                    <td>$${subtotal.toFixed(2)}</td>
                    <td><button onclick="eliminarProducto(${producto.id}); mostrarCarrito()">Eliminar</button></td>
                </tr>
            `;
        }).join("")
        : '<tr><td colspan="6">El carrito está vacío.</td></tr>';

    listaCarrito.innerHTML = `
        <table class="tabla-carrito">
            <thead>
                <tr>
                 
                    <th scope="col">Nombre</th>
                    <th scope="col">Cantidad</th>
                    <th scope="col">Precio unitario</th>
                    <th scope="col">Subtotal</th>
                    <th scope="col">Acción</th>
                </tr>
            </thead>
            <tbody>${filas}</tbody>
        </table>
    `;
    // Actualizar el total
    const totalElement = document.getElementById("total");
    totalElement.textContent = calcularTotal().toFixed(2);
}
function finalizarCompra() {
    const carrito = obtenerCarrito();
    if (carrito.length === 0) {
        swal.fire({
            title: "Carrito vacío",
            text: "No hay productos en el carrito para finalizar la compra.",
            icon: "warning",
            confirmButtonText: "Aceptar"
        });
        return;
    }
    swal.fire({
        title: "Compra finalizada",
        text: "Su compra ha sido finalizada con éxito.",
        icon: "success",
        confirmButtonText: "Aceptar"
    });
    vaciarCarrito();
}

mostrarCarrito();