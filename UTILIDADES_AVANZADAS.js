/* SCRIPT DE UTILIDADES AVANZADAS */
/* Agregar este contenido a script.js para más funcionalidades */

// ============================================================
// FUNCIONES DE IMPORTACIÓN Y EXPORTACIÓN DE DATOS
// ============================================================

/**
 * Importar datos desde un archivo JSON
 */
function importarDatos(archivo) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const datos = JSON.parse(e.target.result);
            
            if (datos.productos) localStorage.setItem('productos', JSON.stringify(datos.productos));
            if (datos.comentarios) localStorage.setItem('comentarios', JSON.stringify(datos.comentarios));
            if (datos.contactos) localStorage.setItem('contactos', JSON.stringify(datos.contactos));
            if (datos.carrito) localStorage.setItem('carrito', JSON.stringify(datos.carrito));
            
            mostrarNotificacion('Datos importados correctamente');
            location.reload();
        } catch (error) {
            alert('Error al importar: ' + error.message);
        }
    };
    reader.readAsText(archivo);
}

/**
 * Crear un backup de todos los datos
 */
function crearBackup() {
    const datos = {
        productos: JSON.parse(localStorage.getItem('productos')),
        comentarios: JSON.parse(localStorage.getItem('comentarios')),
        contactos: JSON.parse(localStorage.getItem('contactos')),
        carrito: JSON.parse(localStorage.getItem('carrito')),
        fecha_backup: new Date().toLocaleString('es-CO')
    };

    const blob = new Blob([JSON.stringify(datos, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_confecciones_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

/**
 * Restaurar desde un backup
 */
function restaurarBackup(archivo) {
    importarDatos(archivo);
}

// ============================================================
// FUNCIONES DE REPORTES
// ============================================================

/**
 * Generar reporte de comentarios
 */
function generarReporteComentarios() {
    const comentarios = JSON.parse(localStorage.getItem('comentarios')) || [];
    
    let reporte = 'REPORTE DE COMENTARIOS\n';
    reporte += '='.repeat(50) + '\n\n';
    
    const calificacionesPromedio = comentarios.reduce((sum, c) => sum + c.calificacion, 0) / comentarios.length || 0;
    
    reporte += `Total de comentarios: ${comentarios.length}\n`;
    reporte += `Calificación promedio: ${calificacionesPromedio.toFixed(2)}/5\n\n`;
    
    reporte += 'DETALLES:\n';
    comentarios.forEach((comentario, index) => {
        reporte += `\n${index + 1}. ${comentario.nombre} - ${comentario.calificacion}⭐\n`;
        reporte += `   "${comentario.texto}"\n`;
        reporte += `   Fecha: ${comentario.fecha}\n`;
    });
    
    console.log(reporte);
    return reporte;
}

/**
 * Generar reporte de mensajes de contacto
 */
function generarReporteContacto() {
    const contactos = JSON.parse(localStorage.getItem('contactos')) || [];
    
    let reporte = 'REPORTE DE CONTACTOS\n';
    reporte += '='.repeat(50) + '\n\n';
    
    reporte += `Total de mensajes: ${contactos.length}\n\n`;
    
    reporte += 'DETALLES:\n';
    contactos.forEach((contacto, index) => {
        reporte += `\n${index + 1}. De: ${contacto.nombre}\n`;
        reporte += `   Email: ${contacto.email}\n`;
        reporte += `   Asunto: ${contacto.asunto}\n`;
        reporte += `   Mensaje: ${contacto.mensaje}\n`;
        reporte += `   Fecha: ${contacto.fecha}\n`;
    });
    
    console.log(reporte);
    return reporte;
}

/**
 * Generar reporte de carrito
 */
function generarReporteCarrito() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const resumen = obtenerResumenCarrito();
    
    let reporte = 'REPORTE DEL CARRITO\n';
    reporte += '='.repeat(50) + '\n\n';
    
    reporte += `Cantidad de artículos: ${resumen.cantidad}\n`;
    reporte += `Total: $${resumen.total.toLocaleString('es-CO')}\n\n`;
    
    if (carrito.length > 0) {
        reporte += 'PRODUCTOS:\n';
        carrito.forEach((item, index) => {
            reporte += `\n${index + 1}. ${item.nombre}\n`;
            reporte += `   Cantidad: ${item.cantidad}\n`;
            reporte += `   Precio unitario: $${item.precio.toLocaleString('es-CO')}\n`;
            reporte += `   Subtotal: $${(item.precio * item.cantidad).toLocaleString('es-CO')}\n`;
        });
    } else {
        reporte += 'El carrito está vacío\n';
    }
    
    console.log(reporte);
    return reporte;
}

// ============================================================
// FUNCIONES DE ADMINISTRACIÓN DE PRODUCTOS
// ============================================================

/**
 * Agregar un nuevo producto
 */
function agregarProducto(nombre, descripcion, precio, categoria, imagen) {
    const productos = JSON.parse(localStorage.getItem('productos'));
    
    const nuevoProducto = {
        id: Math.max(...productos.map(p => p.id), 0) + 1,
        nombre,
        descripcion,
        precio,
        categoria,
        imagen
    };
    
    productos.push(nuevoProducto);
    localStorage.setItem('productos', JSON.stringify(productos));
    renderProductos();
    
    mostrarNotificacion(`Producto "${nombre}" agregado exitosamente`);
    return nuevoProducto;
}

/**
 * Eliminar un producto
 */
function eliminarProducto(productoId) {
    const productos = JSON.parse(localStorage.getItem('productos'));
    const productoEliminado = productos.find(p => p.id === productoId);
    
    const productosActualizados = productos.filter(p => p.id !== productoId);
    localStorage.setItem('productos', JSON.stringify(productosActualizados));
    renderProductos();
    
    if (productoEliminado) {
        mostrarNotificacion(`Producto "${productoEliminado.nombre}" eliminado`);
    }
}

/**
 * Actualizar un producto
 */
function actualizarProducto(productoId, nuevosDatos) {
    const productos = JSON.parse(localStorage.getItem('productos'));
    const index = productos.findIndex(p => p.id === productoId);
    
    if (index !== -1) {
        productos[index] = {
            ...productos[index],
            ...nuevosDatos
        };
        localStorage.setItem('productos', JSON.stringify(productos));
        renderProductos();
        mostrarNotificacion('Producto actualizado');
        return productos[index];
    }
}

/**
 * Buscar productos por nombre
 */
function buscarProductos(termino) {
    const productos = JSON.parse(localStorage.getItem('productos'));
    return productos.filter(p => 
        p.nombre.toLowerCase().includes(termino.toLowerCase()) ||
        p.descripcion.toLowerCase().includes(termino.toLowerCase())
    );
}

/**
 * Obtener productos por categoría
 */
function obtenerPorCategoria(categoria) {
    const productos = JSON.parse(localStorage.getItem('productos'));
    return productos.filter(p => p.categoria === categoria);
}

/**
 * Obtener todas las categorías
 */
function obtenerCategorias() {
    const productos = JSON.parse(localStorage.getItem('productos'));
    return [...new Set(productos.map(p => p.categoria))];
}

// ============================================================
// FUNCIONES DE ADMINISTRACIÓN DE COMENTARIOS
// ============================================================

/**
 * Eliminar un comentario
 */
function eliminarComentario(comentarioId) {
    const comentarios = JSON.parse(localStorage.getItem('comentarios')) || [];
    const comentariosFiltrados = comentarios.filter(c => c.id !== comentarioId);
    
    localStorage.setItem('comentarios', JSON.stringify(comentariosFiltrados));
    renderComentarios();
    mostrarNotificacion('Comentario eliminado');
}

/**
 * Obtener calificación promedio
 */
function obtenerCalificacionPromedio() {
    const comentarios = JSON.parse(localStorage.getItem('comentarios')) || [];
    if (comentarios.length === 0) return 0;
    
    const suma = comentarios.reduce((acc, c) => acc + c.calificacion, 0);
    return (suma / comentarios.length).toFixed(2);
}

/**
 * Obtener estadísticas de calificaciones
 */
function obtenerEstadisticasCalificaciones() {
    const comentarios = JSON.parse(localStorage.getItem('comentarios')) || [];
    const estadisticas = {
        total: comentarios.length,
        promedio: obtenerCalificacionPromedio(),
        por_estrellas: {}
    };
    
    for (let i = 1; i <= 5; i++) {
        estadisticas.por_estrellas[`${i}_estrellas`] = comentarios.filter(c => c.calificacion === i).length;
    }
    
    return estadisticas;
}

// ============================================================
// FUNCIONES DE CARRITO AVANZADO
// ============================================================

/**
 * Calcular impuestos (IVA)
 */
function calcularIVA(total, porcentaje = 19) {
    return (total * porcentaje) / 100;
}

/**
 * Obtener resumen completo del carrito con IVA
 */
function obtenerResumenCompletoCarrito() {
    const resumen = obtenerResumenCarrito();
    const iva = calcularIVA(resumen.total);
    
    return {
        subtotal: resumen.total,
        iva: parseFloat(iva.toFixed(2)),
        total_con_iva: parseFloat((resumen.total + iva).toFixed(2)),
        cantidad_items: resumen.cantidad,
        items: resumen.items
    };
}

/**
 * Aplicar descuento al carrito
 */
function aplicarDescuento(porcentaje) {
    const resumen = obtenerResumenCarrito();
    const descuento = (resumen.total * porcentaje) / 100;
    
    return {
        subtotal: resumen.total,
        descuento: parseFloat(descuento.toFixed(2)),
        total_final: parseFloat((resumen.total - descuento).toFixed(2))
    };
}

/**
 * Vaciar carrito
 */
function vaciarCarrito() {
    if (confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
        localStorage.removeItem('carrito');
        mostrarNotificacion('Carrito vaciado');
        return true;
    }
    return false;
}

/**
 * Completar compra (simular)
 */
function completarCompra() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    if (carrito.length === 0) {
        alert('El carrito está vacío');
        return false;
    }
    
    const resumen = obtenerResumenCompletoCarrito();
    
    // Guardar compra
    const compra = {
        id: Date.now(),
        items: carrito,
        subtotal: resumen.subtotal,
        iva: resumen.iva,
        total: resumen.total_con_iva,
        fecha: new Date().toLocaleString('es-CO'),
        estado: 'completada'
    };
    
    let compras = JSON.parse(localStorage.getItem('compras')) || [];
    compras.unshift(compra);
    localStorage.setItem('compras', JSON.stringify(compras));
    
    // Limpiar carrito
    localStorage.removeItem('carrito');
    
    mostrarNotificacion(`¡Compra completada! Total: $${resumen.total_con_iva.toLocaleString('es-CO')}`);
    return compra;
}

// ============================================================
// FUNCIONES DE UTILIDAD GENERAL
// ============================================================

/**
 * Estadísticas generales del sitio
 */
function obtenerEstadisticasGenerales() {
    const productos = JSON.parse(localStorage.getItem('productos')) || [];
    const comentarios = JSON.parse(localStorage.getItem('comentarios')) || [];
    const contactos = JSON.parse(localStorage.getItem('contactos')) || [];
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const compras = JSON.parse(localStorage.getItem('compras')) || [];
    
    return {
        productos_totales: productos.length,
        comentarios_totales: comentarios.length,
        mensajes_contacto: contactos.length,
        items_carrito: carrito.length,
        compras_completadas: compras.length,
        calificacion_promedio: obtenerCalificacionPromedio(),
        valor_carrito_actual: obtenerResumenCarrito().total
    };
}

/**
 * Ver estadísticas en consola
 */
function verEstadisticas() {
    const estadisticas = obtenerEstadisticasGenerales();
    console.table(estadisticas);
    return estadisticas;
}

/**
 * Validar email
 */
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Validar teléfono
 */
function validarTelefono(telefono) {
    const regex = /^[0-9\s\-\+\(\)]{10,}$/;
    return regex.test(telefono);
}

// ============================================================
// MENSAJE DE AYUDA
// ============================================================

console.log(`
╔══════════════════════════════════════════════════════════╗
║     FUNCIONES AVANZADAS - Confecciones Premium          ║
╚══════════════════════════════════════════════════════════╝

📊 REPORTES:
  • generarReporteComentarios()
  • generarReporteContacto()
  • generarReporteCarrito()
  • verEstadisticas()

📦 PRODUCTOS:
  • agregarProducto(nombre, desc, precio, cat, imagen)
  • eliminarProducto(id)
  • actualizarProducto(id, datos)
  • buscarProductos(termino)
  • obtenerPorCategoria(categoria)
  • obtenerCategorias()

💬 COMENTARIOS:
  • eliminarComentario(id)
  • obtenerCalificacionPromedio()
  • obtenerEstadisticasCalificaciones()

🛒 CARRITO:
  • obtenerResumenCompletoCarrito()
  • aplicarDescuento(porcentaje)
  • vaciarCarrito()
  • completarCompra()
  • calcularIVA(total, porcentaje)

💾 DATOS:
  • crearBackup()
  • restaurarBackup(archivo)
  • exportarDatos()
  • obtenerEstadisticasGenerales()

Ejemplo: agregarProducto('Nombre', 'Descripción', 100000, 'Categoría', 'url-imagen')
`);
