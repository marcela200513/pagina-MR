// Datos de Servicios/Productos
const productos = [
    {
        id: 1,
        nombre: 'The Signature Look',
        descripcion: 'Servicio de asesoría personalizada para encontrar tu estilo único',
        precio: 150000,
        imagen: 'https://images.unsplash.com/photo-1591868827798-f12e2e23f16f?w=400&h=300&fit=crop'
    },
    {
        id: 2,
        nombre: 'Capsule Wardrobe',
        descripcion: 'Creamos tu guardarropa cápsula con piezas versátiles y elegantes',
        precio: 200000,
        imagen: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=300&fit=crop'
    },
    {
        id: 3,
        nombre: 'Brand Styling',
        descripcion: 'Servicio completo de styling personalizado para eventos especiales',
        precio: 180000,
        imagen: 'https://images.unsplash.com/photo-1539008588-a694612066ba?w=400&h=300&fit=crop'
    },
    {
        id: 4,
        nombre: 'Confección Personalizada',
        descripcion: 'Prendas personalizadas según tus medidas y preferencias',
        precio: 250000,
        imagen: 'https://images.unsplash.com/photo-1595777707802-7b926ef60854?w=400&h=300&fit=crop'
    },
    {
        id: 5,
        nombre: 'Consultoría de Imagen',
        descripcion: 'Transformación completa de tu imagen personal',
        precio: 300000,
        imagen: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'
    },
    {
        id: 6,
        nombre: 'Asesoría de Color',
        descripcion: 'Descubre los colores que más favorecen a tu tipo de piel',
        precio: 120000,
        imagen: 'https://images.unsplash.com/photo-1495217269840-e51953f4213f?w=400&h=300&fit=crop'
    }
];

// Inicializar localStorage con productos
document.addEventListener('DOMContentLoaded', function() {
    // Cargar productos en localStorage si no existen
    if (!localStorage.getItem('productos')) {
        localStorage.setItem('productos', JSON.stringify(productos));
    }

    // Cargar comentarios
    if (!localStorage.getItem('comentarios')) {
        localStorage.setItem('comentarios', JSON.stringify([]));
    }

    // Cargar mensajes de contacto
    if (!localStorage.getItem('contactos')) {
        localStorage.setItem('contactos', JSON.stringify([]));
    }

    // Renderizar productos
    renderProductos();

    // Renderizar comentarios guardados
    renderComentarios();

    // Configurar event listeners
    configurarEventListeners();

    // Animación de scroll
    observarElementos();
});

// Renderizar Productos
function renderProductos() {
    const container = document.getElementById('productosContainer');
function renderProductos() {
    const container = document.getElementById('productosContainer');
    if (!container) return;

    const productosGuardados = JSON.parse(localStorage.getItem('productos'));

    container.innerHTML = '';

    productosGuardados.forEach(producto => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4 mb-4';
        
        col.innerHTML = `
            <div class="service-card">
                <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
                <div class="service-card-body">
                    <h5>${producto.nombre}</h5>
                    <p>${producto.descripcion}</p>
                    <div class="service-price">$${producto.precio.toLocaleString('es-CO')}</div>
                    <button class="btn btn-gold w-100" onclick="contactarServicio('${producto.nombre}')">
                        <i class="fas fa-envelope"></i> Solicitar Servicio
                    </button>
                </div>
            </div>
        `;

        container.appendChild(col);
    });
}

// Contactar servicio
function contactarServicio(nombreServicio) {
    // Guardar el servicio seleccionado
    localStorage.setItem('servicioSeleccionado', nombreServicio);
    
    // Desplazar al formulario de contacto
    const contactoSection = document.getElementById('contacto');
    if (contactoSection) {
        contactoSection.scrollIntoView({ behavior: 'smooth' });
        
        // Enfocar el campo de asunto
        setTimeout(() => {
            const asuntoInput = document.getElementById('asuntoContacto');
            if (asuntoInput) {
                asuntoInput.value = `Interesado en: ${nombreServicio}`;
                asuntoInput.focus();
            }
        }, 500);
    }

    mostrarNotificacion(`Interesado en: ${nombreServicio}`);
}

// Mostrar notificación
function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-0';
    notificacion.style.cssText = 'z-index: 9999; margin: 20px; max-width: 400px;';
    notificacion.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(notificacion);

    setTimeout(() => {
        notificacion.remove();
    }, 3000);
}
// Mostrar notificación
function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 end-0';
    notificacion.style.cssText = 'z-index: 9999; margin: 20px; max-width: 400px;';
    notificacion.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(notificacion);

    setTimeout(() => {
        notificacion.remove();
    }, 3000);
}

// Configurar event listeners
function configurarEventListeners() {
    // Formulario de Comentarios
    const formComentario = document.getElementById('formComentario');
    if (formComentario) {
        formComentario.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombreComentario').value;
            const texto = document.getElementById('textoComentario').value;
            const calificacion = document.getElementById('calificacion').value;

            const nuevoComentario = {
                id: Date.now(),
                nombre,
                texto,
                calificacion: parseInt(calificacion),
                fecha: new Date().toLocaleDateString('es-CO')
            };

            // Guardar en localStorage
            let comentarios = JSON.parse(localStorage.getItem('comentarios')) || [];
            comentarios.unshift(nuevoComentario);
            localStorage.setItem('comentarios', JSON.stringify(comentarios));

            // Limpiar formulario
            formComentario.reset();

            // Renderizar comentarios actualizados
            renderComentarios();

            // Mostrar notificación
            mostrarNotificacion('¡Comentario guardado exitosamente!');
        });
    }

    // Formulario de Contacto
    const formContacto = document.getElementById('formContacto');
    if (formContacto) {
        formContacto.addEventListener('submit', function(e) {
            e.preventDefault();

            const nombre = document.getElementById('nombreContacto').value;
            const email = document.getElementById('emailContacto').value;
            const asunto = document.getElementById('asuntoContacto').value;
            const mensaje = document.getElementById('mensajeContacto').value;

            const nuevoContacto = {
                id: Date.now(),
                nombre,
                email,
                asunto,
                mensaje,
                fecha: new Date().toLocaleString('es-CO')
            };

            // Guardar en localStorage
            let contactos = JSON.parse(localStorage.getItem('contactos')) || [];
            contactos.unshift(nuevoContacto);
            localStorage.setItem('contactos', JSON.stringify(contactos));

            // Limpiar formulario
            formContacto.reset();

            // Mostrar notificación
            mostrarNotificacion('¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.');
        });
    }
}

// Renderizar Comentarios
function renderComentarios() {
    const container = document.getElementById('comentariosContainer');
    const comentarios = JSON.parse(localStorage.getItem('comentarios')) || [];

    container.innerHTML = '';

    if (comentarios.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <p class="text-center text-dark">Aún no hay testimonios. ¡Sé el primero en compartir tu experiencia con nosotros!</p>
            </div>
        `;
        return;
    }

    comentarios.forEach(comentario => {
        const col = document.createElement('div');
        col.className = 'col-md-6 mb-4';

        const estrellas = '⭐'.repeat(comentario.calificacion);

        col.innerHTML = `
            <div class="comentario-card">
                <div class="comentario-header">
                    <div class="comentario-nombre">${comentario.nombre}</div>
                    <div class="comentario-calificacion">${estrellas}</div>
                </div>
                <div class="comentario-texto">"${comentario.texto}"</div>
                <div class="comentario-fecha">${comentario.fecha}</div>
            </div>
        `;

        container.appendChild(col);
    });
}

// Animación al hacer scroll
function observarElementos() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    // Observar elementos de productos y comentarios
    document.querySelectorAll('.product-card, .comment-card').forEach(el => {
        el.classList.add('scroll-animation');
        observer.observe(el);
    });
}

// Función para exportar datos de localStorage (opcional)
function exportarDatos() {
    const datos = {
        servicios: JSON.parse(localStorage.getItem('productos')),
        comentarios: JSON.parse(localStorage.getItem('comentarios')),
        contactos: JSON.parse(localStorage.getItem('contactos'))
    };

    console.log('Datos almacenados:', datos);
    return datos;
}

// Función para limpiar localStorage (solo para desarrollo)
function limpiarDatos() {
    if (confirm('¿Estás seguro de que deseas limpiar todos los datos? Esta acción no se puede deshacer.')) {
        localStorage.clear();
        location.reload();
    }
}

// Escuchar cambios en el storage (útil si el sitio está abierto en múltiples pestañas)
window.addEventListener('storage', function(e) {
    if (e.key === 'productos' || e.key === 'comentarios') {
        location.reload();
    }
});

// Función auxiliar para formatear moneda
function formatearMoneda(valor) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP'
    }).format(valor);
}

console.log('MR Confecciones - Sitio web cargado correctamente');
console.log('Comandos útiles en consola:');
console.log('- exportarDatos() : Ver todos los datos almacenados');
console.log('- limpiarDatos() : Limpiar todos los datos (desarrollo)');

