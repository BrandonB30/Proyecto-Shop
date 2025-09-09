🛍️ Shop
Proyecto básico de tienda de ropa online creado con React + Vite.
Este proyecto sirve como práctica para aprender a integrar React Router, Bootstrap y la organización de componentes en una aplicación real.

📌 Características
⚛️ Desarrollado con React + Vite (rápido y moderno).

🛣️ Navegación con React Router (rutas anidadas y dinámicas).

🎨 Estilos con Bootstrap 5 (navbar, cards, botones, grid).

🛒 Carrito de compras simulado.

📱 Diseño responsive.

📂 Estructura del proyecto
csharp
Copiar código
uter-shop/
 ├── public/               # Archivos públicos
 ├── src/
 │   ├── main.jsx          # Punto de entrada
 │   ├── ui/
 │   │    └── AppLayout.jsx
 │   ├── pages/
 │   │    ├── Home.jsx
 │   │    ├── ProductsLayout.jsx
 │   │    ├── ProductsList.jsx
 │   │    ├── ProductDetail.jsx
 │   │    ├── Cart.jsx
 │   │    └── NotFound.jsx
 │   └── shared/
 │        └── products.js
 ├── package.json
 └── README.md
🚀 Instalación y uso
Clonar el repositorio:

bash
Copiar código
git clone https://github.com/TU-USUARIO/uter-shop.git
cd uter-shop
Instalar dependencias:

bash
Copiar código
npm install
Ejecutar el servidor de desarrollo:

bash
Copiar código
npm run dev
Abrir en el navegador:

arduino
Copiar código
http://localhost:5173/
🖼️ Vistas principales
/ → Página de inicio con bienvenida.

/products → Lista de productos (ropa).

/products/:id → Detalle de un producto.

/cart → Carrito de compras.

* → Página 404.

🎯 Objetivo del proyecto
El objetivo es construir una aplicación web simple que simule una tienda de ropa online, sirviendo como práctica para:

Manejo de componentes y props en React.

Uso de rutas dinámicas con parámetros (/products/:id).

Manejo de layouts y componentes compartidos.

Integración de Bootstrap 5 para una UI moderna y responsive.

📌 Próximos pasos / Mejoras posibles
Implementar un estado global para el carrito (con Context API o Redux).

Conectar con una API real de productos.

Agregar autenticación de usuarios.

Implementar búsqueda y filtrado de productos.

✨ Proyecto programacion WEB
