function mostrarProductos(){
    /* const productos = JSON.parse(localStorage.getItem("productos")) || []; */
    let gridProductos = document.getElementById("grid-productos");

    if (!gridProductos) {
        return;
    }

    gridProductos.innerHTML = "";

   for (let i = 0; i < productos.length; i++) {
        const producto = productos[i];
        gridProductos.innerHTML += `
            <div class="card-producto">
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                    <h3>${producto.nombre}</h3>
                    <p>${producto.descripcion}</p>
                    
                    <span class="precio">Precio: $${producto.precio.toFixed(2)}</span>
                    <button onclick="agregarProducto(${producto.id})" >
                    Agregar
                    </button>
                   
            </div>
        `;
    }
               
    
}
mostrarProductos();
