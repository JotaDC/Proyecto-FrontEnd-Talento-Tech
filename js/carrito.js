function obtenerCarrito(){
    const carritoGuardado = localStorage.getItem("carrito");
    if (carritoGuardado=== null) {
        return [];
    }
    return JSON.parse(carritoGuardado);
}

function guardarCarrito(carrito){

    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContadorCarrito(); 
}

function agregarProducto(idProducto){
    carrito= obtenerCarrito();
    //buscamos el producto en el array de productos
    const producto = productos.find(producto => producto.id === idProducto);
    //buscamos si el producto ya está en el carrito
    const productoEnCarrito = carrito.find(producto => producto.id === idProducto);
    if (productoEnCarrito) {
        productoEnCarrito.cantidad += 1;
    } else {
        carrito.push({...producto, cantidad: 1});
    }
    guardarCarrito(carrito);

    swal.fire({
        title: "Producto agregado",
        text: `${producto.nombre} ha sido agregado al carrito.`,
        icon: "success",
        confirmButtonText: "Aceptar"
    });




}

function eliminarProducto(idProducto){

    carrito = obtenerCarrito();
    carrito = carrito.filter(producto => producto.id !== idProducto);
    guardarCarrito(carrito);

}

function vaciarCarrito(){
    guardarCarrito([]);
    if (typeof mostrarCarrito === "function") {
        mostrarCarrito();
    }
}

function calcularTotal(){
    carrito = obtenerCarrito();
    let total = 0;
    for (let i = 0; i < carrito.length; i++) {
        total += carrito[i].precio * carrito[i].cantidad;
    }
    return total;
}

function contarProductos(){
    carrito = obtenerCarrito();
    let cantidadTotal = 0;
    for (let i = 0; i < carrito.length; i++) {
        cantidadTotal += carrito[i].cantidad;
    }
    return cantidadTotal;
}

function actualizarContadorCarrito(){
    const contadorCarrito = document.getElementById("contador-carrito");
    const cantidadTotal = contarProductos();
    contadorCarrito.textContent = cantidadTotal;
}

actualizarContadorCarrito();