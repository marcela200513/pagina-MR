# 🎀 Confecciones Premium - Sitio Web

Bienvenido al sitio web de **Confecciones Premium**, una empresa moderna de confecciones diseñada con elegancia, estilo y tecnología responsiva.

## ✨ Características Principales

### 📱 Responsive Design
- Completamente adaptado para dispositivos móviles, tablets y escritorio
- Menú hamburguesa para pantallas pequeñas
- Imágenes y contenido optimizado para todas las resoluciones

### 🎨 Diseño Visual
- **Colores**: Dorado (#d4af37), Negro (#1a1a1a), Beige (#f5f5dc)
- **Tipografía**: Sans-serif (Segoe UI)
- Gradientes elegantes y profesionales
- Efectos visuales modernos al pasar el mouse

### 📁 Secciones del Sitio

1. **Navegar (Navbar)**
   - Navegación fija con logo
   - Enlaces a todas las secciones principales
   - Responsive con menú desplegable en móvil

2. **Carrusel de Imágenes (Inicio)**
   - 3 diapositivas con contenido dinámico
   - Botones de navegación automática y manual
   - Textos y call-to-actions personalizados
   - Transiciones suaves

3. **Quiénes Somos**
   - Descripción de la empresa
   - Valores y fortalezas
   - Imagen de representación
   - Lista de beneficios

4. **Productos y Servicios**
   - 8 productos de ejemplo (completamente editable)
   - Tarjetas con imagen, nombre, descripción y precio
   - Botón "Agregar al Carrito"
   - Hover effects atractivos
   - Sistema de carrito con localStorage

5. **Comentarios**
   - Formulario para dejar comentarios
   - Sistema de calificación por estrellas
   - Visualización de todos los comentarios
   - Almacenamiento en localStorage

6. **Contacto**
   - Información de contacto completa
   - Formulario de contacto funcional
   - Campos validados
   - Almacenamiento de mensajes

7. **Footer**
   - Enlaces a redes sociales
   - Información de derechos
   - Diseño coherente con el tema

## 💾 Sistema de LocalStorage

Todos los datos se guardan localmente en el navegador:

### Datos Almacenados:
- **`productos`**: Listado de productos disponibles
- **`comentarios`**: Comentarios y calificaciones de usuarios
- **`contactos`**: Mensajes de formulario de contacto
- **`carrito`**: Artículos agregados al carrito

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos personalizados con variables CSS
- **Bootstrap 5**: Framework responsivo
- **JavaScript Vanilla**: Funcionalidades interactivas
- **Font Awesome 6.4**: Iconografía
- **LocalStorage API**: Almacenamiento local de datos

## 📋 Archivos del Proyecto

```
sitio web con IA/
├── index.html          # Estructura HTML principal
├── style.css           # Estilos CSS personalizados
├── script.js           # Funcionalidades JavaScript
└── README.md           # Este archivo
```

## 🚀 Cómo Usar

### 1. **Abrir el Sitio**
   - Simplemente abre `index.html` en tu navegador web
   - No requiere servidor, funciona localmente

### 2. **Ver Productos**
   - Navega a la sección "Productos"
   - Haz clic en "Agregar al Carrito"
   - Los productos se guardan en localStorage

### 3. **Dejar Comentarios**
   - Desplázate a "Comentarios"
   - Completa el formulario con tu nombre, comentario y calificación
   - Los comentarios se guardan automáticamente

### 4. **Contactar**
   - Ve a la sección "Contacto"
   - Completa el formulario con tus datos
   - El mensaje se guardará en localStorage

## 🔧 Comandos de Consola (Desarrollo)

Abre la consola del navegador (F12) y utiliza estos comandos:

```javascript
// Ver todos los datos almacenados
exportarDatos()

// Ver resumen del carrito
obtenerResumenCarrito()

// Obtener comentarios guardados
JSON.parse(localStorage.getItem('comentarios'))

// Obtener mensajes de contacto
JSON.parse(localStorage.getItem('contactos'))

// Limpiar todos los datos (solo desarrollo)
limpiarDatos()
```

## 🎯 Funcionalidades Implementadas

### ✅ Completadas
- [x] Menú de navegación responsive
- [x] Carrusel de 3 imágenes
- [x] Sección "Quiénes Somos"
- [x] 8 Productos con descripción y precio
- [x] Sistema de carrito
- [x] Sección de comentarios con calificación
- [x] Formulario de contacto
- [x] almacenamiento en localStorage
- [x] Diseño responsive (móvil, tablet, desktop)
- [x] Colores: Dorado, Negro, Beige
- [x] Tipografía Sans-serif
- [x] Efectos visuales y animaciones
- [x] Footer con redes sociales
- [x] Validación de formularios
- [x] Notificaciones de usuario

## 📱 Responsive Breakpoints

- **Desktop**: > 768px (navegación completa)
- **Tablet**: 577px - 768px (ajustes de espaciado)
- **Móvil**: < 576px (menú hamburguesa, carrusel reducido)

## 🎨 Paleta de Colores

| Color | Código | Uso |
|-------|--------|-----|
| Dorado | #d4af37 | Acentos, botones, bordes |
| Negro | #1a1a1a | Fondo navbar, texto principal |
| Beige | #f5f5dc | Fondo secciones, texto claro |

## 🔐 Seguridad y Privacidad

- Todos los datos se almacenan localmente en el navegador
- No se envía información a servidores externos
- El usuario tiene control total sobre sus datos
- Se puede limpiar el almacenamiento en cualquier momento

## 🌐 Compatibilidad

- Chrome/Chromium ✅
- Firefox ✅
- Safari ✅
- Edge ✅
- Opera ✅

## 📝 Notas Importantes

1. **Imágenes**: El sitio usa imágenes placeholder. Reemplaza las URLs con tus propias imágenes.
2. **Datos**: Todos los datos son de ejemplo y pueden ser modificados fácilmente.
3. **LocalStorage**: Ten en cuenta que el almacenamiento local tiene un límite (~5-10MB según el navegador).
4. **Contacto**: Los mensajes se guardan localmente. Para una solución real, integra un backend.

## ✉️ Contacto y Soporte

Para más información o personalización del sitio, contacta con:
- **Email**: info@confeccionespremium.com
- **Teléfono**: +1 (555) 123-4567
- **Ubicación**: Calle Principal 123, Ciudad, País

## 📄 Licencia

Este proyecto es de uso libre para fines educativos y comerciales.

---

**Hecho con ♥ para Confecciones Premium**
Versión 1.0 - Diciembre 2024
