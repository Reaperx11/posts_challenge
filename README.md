# Posts App – Frontend

Aplicación web para la gestión de publicaciones (Posts), desarrollada con Next.js y React.

## Tecnologías

- **Next.js:** Framework de React.
- **React:** Construcción de interfaces mediante componentes.
- **JavaScript:** Lenguaje de desarrollo.
- **Redux Toolkit:** Gestión del estado global.
- **RTK Query:** Consultas, mutations y administración de caché de la API.
- **Material UI (MUI):** Componentes y estilos de interfaz.

## Características

- Listado de publicaciones.
- Creación de publicaciones.
- Eliminación de publicaciones.
- Búsqueda y filtrado de publicaciones.
- Validación de campos obligatorios.
- Actualizaciones optimistas mediante RTK Query.
- Manejo de errores de las peticiones.
- Notificaciones mediante Alert y Snackbar.
- Diseño basado en componentes reutilizables.

## Estructura del proyecto

posts_challenge/
│
├── public/
│
├── src/
│   │
│   ├── app/
│   │   └── post/
│   │       ├── page.js
│   │       └── post-page.scss
│   │
│   ├── components/
│   │   ├── modules/
│   │   │   └── posts/
│   │   │       ├── List.js
│   │   │       └── NewPost.js
│   │   │
│   │   ├── ui/
│   │   │   ├── DeleteButton.js
│   │   │   ├── SearchBar.js
│   │   │   └── AlertMessage.js
│   │   │
│   │   └── styles/
│   │       ├── delete-button.scss
│   │       ├── list.scss
│   │       ├── new-post.scss
│   │       └── search-bar.scss
│   │
│   └── store/
│       ├── api/
│       │   └── posts/
│       │       └── postsApi.js
│       │
│       ├── selectors/
│       │   └── posts/
│       │       └── postsSelectors.js
│       │
│       ├── slices/
│       │   └── posts/
│       │       └── postsSlice.js
│       │
│       └── store.js
│
├── .env.local
├── package.json
└── next.config.js

## Requisitos

- Node.js
- npm
- Backend REST API disponible.

## Instalación

Clonar el repositorio e ingresar a la carpeta del frontend:

```bash
git clone <repository-url>
cd frontend
```

Instalar dependencias:

```bash
npm install
```

## Variables de entorno

Crear un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

Esta variable define la URL base utilizada por RTK Query para comunicarse con el backend.

### Desarrollo

```bash
npm run dev
```

Aplicación disponible en:

```text
http://localhost:3000
```

### Producción

Generar el build:

```bash
npm run build
```

Iniciar:

```bash
npm start
```


### Redux Toolkit

Se utiliza para administrar el estado global de la aplicación.

### RTK Query

Se encarga de la comunicación con el backend mediante endpoints de consulta y mutations.

Incluye:

- `getPosts`: obtener publicaciones.
- `createPost`: crear publicaciones.
- `deletePost`: eliminar publicaciones.
- Actualizaciones optimistas de caché.
- Rollback ante errores.
- Gestión de estados de carga y errores.

### Componentes

La interfaz se organiza mediante componentes modulares y reutilizables.

- `modules`: componentes asociados a funcionalidades específicas.
- `ui`: componentes reutilizables de interfaz.

## Autor
Nicolás Albornoz

