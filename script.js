document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('formularioProducto');
    const contenedor = document.getElementById('contenedorProductos');
    const botonEnviar = document.getElementById('botonEnviar');
    const mensajeCampo = document.getElementById('mensaje');

    let productos = [];
    let idProductoEditando = null;

    // Funcion para la muestra un mensaje en pantalla 
    function mostrarMensaje(texto, tipo = 'success') {
        mensajeCampo.textContent = texto;
        mensajeCampo.className = `mensaje ${tipo}`;
        setTimeout(() => {
            mensajeCampo.textContent = '';
            mensajeCampo.className = 'mensaje';
        }, 3000);
    }

    // Calcula el precio final aplicando descuento si hay cupón
    function calcularPrecio(valor, cupon) {
        if (cupon === 'DESCUENTO01') {
            return valor * 0.5;
        }
        return valor;
    }

    // Resetea el formulario y limpia el ID de edicion
    function limpiarFormulario() {
        formulario.reset();
        idProductoEditando = null;
    }

    // Renderiza todas las tarjetas de productos en el contenedor
    function mostrarProductos() {
        contenedor.innerHTML = '';

        productos.forEach(producto => {
            const tarjeta = document.createElement('div');
            tarjeta.className = 'tarjeta';

            const precioFinal = calcularPrecio(producto.valor, producto.cupon);

            tarjeta.innerHTML = `
                <img src="${producto.imagen}" alt="${producto.titulo}">
                <h3>${producto.titulo}</h3>
                <p>${producto.descripcion}</p>
                <p class="precio">Precio: $${precioFinal.toFixed(2)}</p>
                <div class="acciones">
                    <button class="editar">Editar</button>
                    <button class="eliminar">Eliminar</button>
                </div>
            `;

            tarjeta.querySelector('.editar').addEventListener('click', function() {
                document.getElementById('imagen').value = producto.imagen;
                document.getElementById('titulo').value = producto.titulo;
                document.getElementById('descripcion').value = producto.descripcion;
                document.getElementById('valor').value = producto.valor;
                document.getElementById('cupon').value = producto.cupon;
                idProductoEditando = producto.id;
                botonEnviar.textContent = 'Actualizar';
            });

            tarjeta.querySelector('.eliminar').addEventListener('click', function() {
                productos = productos.filter(item => item.id !== producto.id);
                mostrarMensaje('Producto eliminado correctamente.', 'info');
                mostrarProductos();
            });

            contenedor.appendChild(tarjeta);
        });
    }

    // Maneja el envío del formulario para agregar o editar productos
    formulario.addEventListener('submit', function(event) {
        event.preventDefault();

        const imagen = document.getElementById('imagen').value;
        const titulo = document.getElementById('titulo').value;
        const descripcion = document.getElementById('descripcion').value;
        const valor = parseFloat(document.getElementById('valor').value);
        const cupon = document.getElementById('cupon').value.toUpperCase();

        if (!imagen || !titulo || !descripcion || isNaN(valor)) {
            mostrarMensaje('Por favor completa todos los campos obligatorios.', 'error');
            return;
        }

        if (idProductoEditando !== null) {
            productos = productos.map(producto => {
                if (producto.id === idProductoEditando) {
                    return { id: producto.id, imagen, titulo, descripcion, valor, cupon };
                }
                return producto;
            });
            botonEnviar.textContent = 'Guardar';
            mostrarMensaje('Producto actualizado correctamente.', 'success');
        } else {
            productos.push({ id: Date.now(), imagen, titulo, descripcion, valor, cupon });
            mostrarMensaje('Producto agregado correctamente.', 'success');
        }

        limpiarFormulario();
        mostrarProductos();
    });

    mostrarProductos();
});