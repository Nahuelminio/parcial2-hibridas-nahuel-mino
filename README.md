# ORVEN — Relojería (MERN)

Final de Aplicaciones Híbridas. Tienda de relojes con backend en Node + Express + MongoDB
(API REST con autenticación JWT) y frontend en React con Vite.

El proyecto tiene tres entidades: **usuarios**, **productos** (relojes) y **marcas**.
Cada producto pertenece a una marca, y una marca puede no tener ningún producto.

## Sitio publicado

| Parte | URL |
|---|---|
| Frontend (FrontOffice + BackOffice) | https://parcial2-hibridas-nahuel-mino.vercel.app |
| Backend (API REST) | https://orven-api.onrender.com |

Usuarios de prueba:

| Email | Contraseña | Rol | Qué puede hacer |
|---|---|---|---|
| `admin@orven.com` | `Orven2026` | admin | Entra al BackOffice y hace el ABM de productos y marcas |
| `demo@orven.com` | `Demo2026` | user | Navega la parte pública con la sesión iniciada |

> La API corre en el plan gratuito de Render, que apaga el servicio después de 15 minutos
> sin tráfico. Si la primera visita tarda en responder, es el servidor despertando:
> esperá unos segundos y recargá.

## Secciones

- **FrontOffice** (público): home con las categorías, listado de productos con filtros por
  categoría y por precio máximo, detalle de cada reloj, listado de marcas y detalle de marca
  con sus productos.
- **BackOffice** (`/admin`, solo rol admin): alta, edición y baja de productos y de marcas.
  Las rutas están protegidas con `PrivateRoute`, que redirige al login si no hay sesión
  y bloquea el acceso si el usuario no tiene el rol necesario.

## Tecnologías

**Backend:** Express 5, driver nativo de MongoDB, bcrypt, jsonwebtoken, zod, cors, dotenv.
**Frontend:** React 19, Vite, React Router, Context API, react-hook-form + zod, Bootstrap 5, react-toastify.

## Estructura

```
back/
├── api/controllers/     controladores de la API
├── api/routes/          rutas (URIs de cada recurso)
├── config/db.js         conexión a MongoDB
├── data/                categorías fijas y script de carga inicial
├── middlewares/         validación de datos (zod) y de token/rol (JWT)
├── schemas/             esquemas de zod de cada entidad
├── services/            acceso a la base de datos
└── public/img/          imágenes de los productos

front/src/
├── components/          reutilizables (Navbar, Layout, cards, formularios, PrivateRoute)
├── context/             SessionProvider, el estado de la sesión
├── hooks/               hooks propios que piden datos a la API
├── pages/               una carpeta por sección (auth, productos, marcas, admin)
├── schemas/             validaciones del lado del cliente
└── services/            toda la comunicación con la API
```

## Cómo levantarlo

Necesitás Node 20 o superior y una base de datos MongoDB (Atlas o local).

### 1. Backend

```bash
cd back
npm install
cp .env.example .env     # completar con los datos reales
npm run dev
```

Variables del `.env`:

| Variable | Para qué sirve |
|---|---|
| `MONGO_URI` | string de conexión a MongoDB |
| `DB_NAME` | nombre de la base (por defecto `AH20232CP1`) |
| `JWT_SECRET` | clave con la que se firman los tokens |
| `JWT_EXPIRES` | duración del token (por defecto `2h`) |
| `PORT` | puerto de la API (por defecto `3333`) |

Para cargar datos de prueba (marcas, relojes y dos usuarios):

```bash
npm run seed
```

Crea `admin@orven.com` con contraseña `Orven2026` (rol admin) y
`demo@orven.com` con contraseña `Demo2026` (rol user).

### 2. Frontend

```bash
cd front
npm install
cp .env.example .env.development
npm run dev
```

El front queda en `http://localhost:5173` y pega contra `VITE_API_URL`.

## Cómo está desplegado

| Parte | Servicio | Configuración |
|---|---|---|
| Base de datos | MongoDB Atlas | Cluster `dwm4av`, base `AH20232CP1`. En Network Access está habilitado `0.0.0.0/0` para que pueda conectarse desde cualquier IP. |
| Backend | Render (Web Service, plan free) | Root directory `back`, build `npm install`, start `npm start`. Las variables del `.env` se cargan como Environment Variables. El puerto lo asigna Render y el código lo lee con `process.env.PORT`. |
| Frontend | Vercel (plan free) | Root directory `front`, preset Vite, build `npm run build`, salida `dist`. La variable `VITE_API_URL` apunta a la API de Render. |

El archivo `front/vercel.json` redirige todas las rutas a `index.html`, para que recargar una
URL interna como `/productos` la resuelva React Router en lugar de devolver un 404.

Los dos servicios están conectados al repositorio: cada push a `main` dispara un nuevo deploy.

## Endpoints

### Usuarios

| Método | URI | Acceso |
|---|---|---|
| POST | `/api/usuarios` | público (registro) |
| POST | `/api/usuarios/login` | público (devuelve el token) |
| GET | `/api/usuarios/perfil` | con token |
| GET | `/api/usuarios` | solo admin |

### Productos

| Método | URI | Acceso |
|---|---|---|
| GET | `/api/productos` | público (filtros: `category`, `maxPrice`, `brandId`) |
| GET | `/api/productos/:id` | público |
| POST | `/api/productos` | solo admin |
| PUT | `/api/productos/:id` | solo admin |
| PATCH | `/api/productos/:id` | solo admin |
| DELETE | `/api/productos/:id` | solo admin |

### Marcas

| Método | URI | Acceso |
|---|---|---|
| GET | `/api/marcas` | público |
| GET | `/api/marcas/:id` | público |
| GET | `/api/marcas/:id/productos` | público |
| POST | `/api/marcas` | solo admin |
| PUT | `/api/marcas/:id` | solo admin |
| PATCH | `/api/marcas/:id` | solo admin |
| DELETE | `/api/marcas/:id` | solo admin |

### Categorías

| Método | URI | Acceso |
|---|---|---|
| GET | `/api/categorias` | público |

## Autenticación

El login devuelve un JWT firmado con `JWT_SECRET`. El frontend lo guarda en `localStorage`
y lo manda en cada pedido con el header `Authorization: Bearer <token>`.

En el backend, `validateToken` verifica el token y `validateRol` controla el rol, así que
las rutas de escritura solo las puede usar un usuario con rol `admin`.

Las contraseñas se guardan encriptadas con bcrypt y nunca se devuelven en las respuestas.

## Validación

Los mismos campos se validan en los dos lados con **zod**: en el backend con un middleware
que corre antes del controlador, y en el frontend con react-hook-form, para avisar al usuario
antes de mandar el formulario.

## Páginas del frontend

| Ruta | Qué muestra | Acceso |
|---|---|---|
| `/` | menú de categorías | público |
| `/productos` | listado con filtros | público |
| `/productos/:id` | detalle del reloj | público |
| `/marcas` | listado de marcas | público |
| `/marcas/:id` | marca y sus relojes | público |
| `/login` y `/register` | ingreso y registro | público |
| `/admin/productos` | ABM de productos | solo admin |
| `/admin/marcas` | ABM de marcas | solo admin |
