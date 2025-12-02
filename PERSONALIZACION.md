<!-- GUÍA DE PERSONALIZACIÓN DEL SITIO WEB -->

# 🎨 Guía de Personalización - Confecciones Premium

## 📝 Cómo Personalizar el Sitio

### 1. CAMBIAR EL NOMBRE DE LA EMPRESA

En `index.html`:
```html
<!-- Navegar -->
<a class="navbar-brand fw-bold fs-4" href="#inicio">
    <span class="text-warning">✨ Confecciones</span> Premium
</a>

<!-- Footer -->
<p class="mb-2">&copy; 2024 Confecciones Premium. Todos los derechos reservados.</p>
```

### 2. CAMBIAR INFORMACIÓN DE CONTACTO

En `index.html`, sección Contacto:
```html
<h6 class="text-beige mb-2"><i class="fas fa-phone text-warning"></i> Teléfono</h6>
<p class="text-white">+1 (555) 123-4567</p>

<h6 class="text-beige mb-2"><i class="fas fa-envelope text-warning"></i> Email</h6>
<p class="text-white">info@confeccionespremium.com</p>

<h6 class="text-beige mb-2"><i class="fas fa-map-marker-alt text-warning"></i> Ubicación</h6>
<p class="text-white">Calle Principal 123, Ciudad, País</p>
```

### 3. CAMBIAR IMÁGENES

Los productos usan imágenes placeholder. Para cambiar:

En `script.js`, modifica el array de `productos`:
```javascript
const productos = [
    {
        id: 1,
        nombre: 'Vestido de Gala Elegante',
        descripcion: 'Vestido largo en tela de seda...',
        precio: 150000,
        categoria: 'Vestidos',
        imagen: 'https://tu-dominio.com/imagen.jpg'  // CAMBIA AQUÍ
    },
    // ... más productos
];
```

### 4. CAMBIAR COLORES

En `style.css`:
```css
:root {
    --color-dorado: #d4af37;      /* Cambiar a otro dorado o color */
    --color-negro: #1a1a1a;       /* Cambiar a otro negro */
    --color-beige: #f5f5dc;       /* Cambiar a otro beige */
    --color-gris-oscuro: #2a2a2a;
}
```

**Opciones de colores alternativos:**
- Dorado: #FFD700, #FFA500
- Negro: #000000, #2C2C2C
- Beige: #E8D5C4, #DCC8BE

### 5. AGREGAR MÁS PRODUCTOS

En `script.js`, añade objetos al array de `productos`:
```javascript
{
    id: 9,
    nombre: 'Nombre del Producto',
    descripcion: 'Descripción aquí',
    precio: 100000,
    categoria: 'Categoría',
    imagen: 'https://url-imagen.jpg'
},
```

### 6. CAMBIAR TIPOGRAFÍA

En `style.css`, modifica:
```css
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

**Otras opciones de tipografía:**
- `'Arial', sans-serif`
- `'Verdana', sans-serif`
- `'Georgia', serif` (cambiar solo si quieres serif)
- `'Trebuchet MS', sans-serif`

### 7. CAMBIAR TEXTO DE SECCIONES

**Sección Quiénes Somos** (en `index.html`):
```html
<h3 class="text-dark fw-bold mb-3">Tradición y Modernidad</h3>
<p class="text-dark mb-3">
    Reemplaza este texto con tu descripción...
</p>
```

**Descripción del Carrusel** (en `index.html`):
```html
<h1 class="display-4 fw-bold text-white mb-3">Elegancia en Cada Puntada</h1>
<p class="fs-5 text-beige mb-4">Ropa premium diseñada para ti</p>
```

### 8. CAMBIAR HORARIO DE ATENCIÓN

En `index.html`:
```html
<h6 class="text-beige mb-2"><i class="fas fa-clock text-warning"></i> Horario</h6>
<p class="text-white">Lunes - Viernes: 9:00 AM - 6:00 PM<br>Sábado: 10:00 AM - 4:00 PM</p>
```

### 9. AGREGAR REDES SOCIALES

En `index.html` footer:
```html
<a href="https://facebook.com/confeccionespremium" class="text-warning me-3">
    <i class="fab fa-facebook-f"></i>
</a>
<a href="https://instagram.com/confeccionespremium" class="text-warning me-3">
    <i class="fab fa-instagram"></i>
</a>
<!-- Reemplaza URLs con tus redes sociales -->
```

### 10. CAMBIAR LOGOTIPO

El logotipo actual es texto. Para usar una imagen:

En `index.html`:
```html
<!-- Actual (texto) -->
<a class="navbar-brand fw-bold fs-4" href="#inicio">
    <span class="text-warning">✨ Confecciones</span> Premium
</a>

<!-- Cambiar a (imagen) -->
<a class="navbar-brand fw-bold fs-4" href="#inicio">
    <img src="https://tu-dominio.com/logo.png" alt="Logo" height="40">
</a>
```

## 🎯 MEJORAS AVANZADAS

### Agregar Google Analytics
En `index.html`, antes de cerrar `</head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Agregar Meta Tags para SEO
En `index.html`, dentro de `<head>`:
```html
<meta name="description" content="Confecciones Premium - Ropa elegante y de calidad">
<meta name="keywords" content="confecciones, ropa, elegante, premium">
<meta name="author" content="Confecciones Premium">
<meta property="og:title" content="Confecciones Premium">
<meta property="og:description" content="Tu tienda de ropa elegante">
<meta property="og:image" content="https://tu-dominio.com/imagen.jpg">
```

### Integrar Formulario con Backend
Para enviar realmente los formularios, modifica `script.js`:
```javascript
formContacto.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Opción 1: Enviar a servidor
    fetch('https://tu-servidor.com/api/contacto', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            nombre, email, asunto, mensaje
        })
    });
    
    // Opción 2: Enviar por email (requiere servicio)
    // Usar EmailJS, Formspree, o similar
});
```

### Agregar Carrito de Compras Real
En `script.js`:
```javascript
// Ver carrito
function verCarrito() {
    const resumen = obtenerResumenCarrito();
    console.log(`Total: $${resumen.total}`);
    console.log(`Cantidad: ${resumen.cantidad} items`);
}

// Vaciar carrito
function vaciarCarrito() {
    localStorage.removeItem('carrito');
}

// Eliminar producto del carrito
function eliminarDelCarrito(productoId) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    carrito = carrito.filter(item => item.id !== productoId);
    localStorage.setItem('carrito', JSON.stringify(carrito));
}
```

## 🖼️ RECOMENDACIONES PARA IMÁGENES

### Tamaños Recomendados:
- **Carrusel**: 1920x600px (recomendado)
- **Productos**: 300x300px
- **Logo**: 200x50px
- **About**: 500x400px

### Sitios para obtener imágenes:
- Unsplash: https://unsplash.com
- Pexels: https://www.pexels.com
- Pixabay: https://pixabay.com
- Freepik: https://freepik.com

## 📊 DATOS ÚTILES DE DEVELOPMENT

### Ver todos los datos guardados:
En la consola del navegador (F12):
```javascript
console.log(JSON.parse(localStorage.getItem('comentarios')))
console.log(JSON.parse(localStorage.getItem('contactos')))
console.log(JSON.parse(localStorage.getItem('carrito')))
```

### Limpiar datos específicos:
```javascript
localStorage.removeItem('comentarios')
localStorage.removeItem('contactos')
localStorage.removeItem('carrito')
```

### Exportar datos a archivo:
```javascript
function exportarJSON() {
    const datos = exportarDatos();
    const json = JSON.stringify(datos, null, 2);
    const blob = new Blob([json], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'datos-confecciones.json';
    a.click();
}
exportarJSON();
```

## 🚀 CHECKLIST DE PERSONALIZACIÓN

- [ ] Cambiar nombre de empresa
- [ ] Actualizar información de contacto
- [ ] Cambiar logo
- [ ] Reemplazar imágenes
- [ ] Actualizar productos
- [ ] Cambiar colores si lo deseas
- [ ] Actualizar texto "Quiénes Somos"
- [ ] Agregar redes sociales reales
- [ ] Agregar Google Analytics
- [ ] Optimizar para SEO
- [ ] Probar en dispositivos móviles
- [ ] Verificar todos los enlaces

## 💡 CONSEJOS FINALES

1. **Mantén consistencia**: El diseño funciona bien con los colores actuales
2. **Imágenes de calidad**: Usa imágenes de alta resolución
3. **Contenido breve**: Mantén descripciones concisas
4. **Prueba en móvil**: Verifica que todo se vea bien
5. **Velocidad**: Comprime imágenes antes de subirlas
6. **Seguridad**: Valida datos en formularios
7. **Backup**: Mantén copias de seguridad

---

¡Listo! Tu sitio está completamente personalizable. Disfruta creando tu experiencia única.
