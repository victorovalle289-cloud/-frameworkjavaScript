# CRUD básico con framework de JavaScript — Inventario ORM

**Actividad SENA · Tecnólogo en Análisis y Desarrollo de Software (ADSO)**  
**Framework elegido:** Vue 3 + Vite  
**API requerida:** Flask + SQLAlchemy · **Base de datos:** MySQL (`db_products`)

## Descripción

Aplicación frontend para consumir la API de inventario de la actividad anterior «Construyendo con ORM». Implementa las operaciones CRUD (GET, POST, PUT y DELETE) para productos, categorías y entradas, con validación de formularios, búsqueda, confirmación de eliminación y avisos de resultado.

## Estructura

```text
Inventario-CRUD-SENA/
├── frontend-vue/
│   ├── src/
│   │   ├── components/CrudPage.vue
│   │   ├── services/ (api.js, config.js, entidades.js, validators.js)
│   │   ├── App.vue
│   │   ├── main.js
│   │   └── estilos.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── database/db_products.sql
├── docs/postman/
├── docs/capturas/
├── .gitignore
└── README.md
```

## Requisito importante: backend de la actividad anterior

La guía indica que el backend Flask + SQLAlchemy ya existe y **no se modifica** en esta actividad. Por eso, esta entrega contiene el frontend Vue y los recursos de documentación; debes copiar la carpeta `backend/` de tu actividad anterior «Construyendo con ORM» dentro de esta carpeta raíz. Ese backend debe exponer `/categorias`, `/products` y `/entradas` en `http://localhost:5000` y tener CORS habilitado.

## Ejecución en Visual Studio Code (Windows)

1. Instala Node.js y MySQL. Abre esta carpeta en Visual Studio Code.
2. Copia aquí el backend de la actividad anterior.
3. Crea la base de datos desde MySQL:

   ```sql
   CREATE DATABASE IF NOT EXISTS db_products CHARACTER SET utf8mb4;
   ```

4. En una terminal, en la carpeta `backend`, activa el entorno virtual, instala sus dependencias y enciende Flask según el README de esa actividad. La API debe quedar en `http://localhost:5000`.
5. En otra terminal ejecuta el cargador de datos de la guía una sola vez, si tienes los archivos de ejemplo de la actividad anterior:

   ```powershell
   python scripts\cargar_datos.py
   ```

6. En otra terminal ejecuta el frontend:

   ```powershell
   cd frontend-vue
   npm install
   npm run dev
   ```

7. Abre `http://localhost:5173`.

## Configuración de la API

La URL se cambia en `frontend-vue/src/services/config.js`:

```js
export const API_URL = 'http://localhost:5000'
```

Si publicas el backend, reemplaza esa dirección por la URL HTTPS real de tu API.

## Rutas utilizadas

| Entidad | GET lista | POST crear | PUT actualizar | DELETE eliminar |
|---|---|---|---|---|
| Categorías | `/categorias` | `/categorias` | `/categorias/{id}` | `/categorias/{id}` |
| Productos | `/products` | `/products` | `/products/{id}` | `/products/{id}` |
| Entradas | `/entradas` | `/entradas` | `/entradas/{id}` | `/entradas/{id}` |

## Validaciones incluidas

- Categoría: nombre y descripción obligatorios; límites de 50 y 150 caracteres.
- Producto: nombre obligatorio, precio mayor a cero, stock mínimo entero no negativo y categoría seleccionada.
- Entrada: producto, cantidad entera mayor a cero, factura, stand y ubicación obligatorios.
- El formulario de edición de entradas no permite cambiar el producto, conforme al contrato de la guía.

## Prueba de compilación

```powershell
cd frontend-vue
npm install
npm run build
```

## Evidencias de la actividad

Guarda en `docs/capturas/` tus capturas reales de:

- Swagger (`http://localhost:5000/apidocs/`) con una petición ejecutada.
- Postman con las operaciones GET, POST, PUT y DELETE.
- Listado, creación, edición y eliminación de cada módulo.
- Validación de formularios.

No se incluyen capturas ficticias: deben tomarse al ejecutar el proyecto conectado a tu backend.

## Publicación en GitHub

Desde la carpeta raíz del proyecto:

```powershell
git init
git add .
git status
git commit -m "CRUD con Vue 3 y API Flask"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```

Antes de subir, verifica que no aparezcan `node_modules`, `venv` ni archivos `.env`. No publiques contraseñas reales de MySQL ni tokens.

## Socialización

En la presentación demuestra el CRUD de productos, explica `api.js` (método, ruta, JSON y respuesta), comenta por qué elegiste Vue 3 y muestra el repositorio.
