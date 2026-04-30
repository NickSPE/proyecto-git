document.addEventListener('DOMContentLoaded', function() {
    const listaProductos = document.getElementById('lista-productos');
    const totalProductos = document.getElementById('total-productos');
    const nombreProductoInput = document.getElementById('nombre-producto');
    const btnAgregar = document.getElementById('btn-agregar');

    // Cargar y mostrar productos al iniciar
    cargarProductos();

    // Event listener para el botón de agregar
    btnAgregar.addEventListener('click', agregarProducto);

    // Función para cargar productos desde la API
    function cargarProductos() {
        // Cargar lista de productos
        fetch('/productos')
            .then(response => response.json())
            .then(data => {
                listaProductos.innerHTML = ''; // Limpiar lista actual
                data.forEach(producto => {
                    const li = document.createElement('li');
                    li.textContent = producto;

                    const deleteBtn = document.createElement('button');
                    deleteBtn.textContent = 'Eliminar';
                    deleteBtn.classList.add('delete-btn');
                    deleteBtn.onclick = () => eliminarProducto(producto);

                    li.appendChild(deleteBtn);
                    listaProductos.appendChild(li);
                });
            });

        // Cargar total de productos
        fetch('/productos/total')
            .then(response => response.json())
            .then(total => {
                totalProductos.textContent = `Total: ${total} productos.`;
            });
    }

    // Función para agregar un nuevo producto
    function agregarProducto() {
        const nombre = nombreProductoInput.value;
        if (nombre) {
            fetch(`/productos?nombre=${encodeURIComponent(nombre)}`, {
                method: 'POST',
            })
            .then(response => response.text())
            .then(() => {
                nombreProductoInput.value = ''; // Limpiar input
                cargarProductos(); // Recargar lista
            });
        }
    }

    // Función para eliminar un producto
    function eliminarProducto(nombre) {
        fetch(`/productos?nombre=${encodeURIComponent(nombre)}`, {
            method: 'DELETE',
        })
        .then(response => response.text())
        .then(() => {
            cargarProductos(); // Recargar lista
        });
    }
});
