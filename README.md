# Movies App con React (SPA)

- Autor: Ángela Lopez Oliva
- Asignatura: Desarrollo Frontend con Frameworks (React)

---

## Descripción

Este proyecto consiste en el desarrollo de una aplicación web de películas utilizando React como Single Page Application (SPA).
La aplicación permite a los usuarios explorar películas populares, consultar detalles y realizar búsquedas mediante navegación en el cliente.

A diferencia de la versión SSR, esta implementación utiliza renderizado en el cliente (Client-Side Rendering) junto con React Router para gestionar las rutas.

---

## Funcionalidades

* Visualización de películas populares
* Búsqueda de películas por título
* Página de detalle de cada película
* Navegación entre páginas mediante React Router
* Consumo de API externa (The Movie Database - TMDB)

---

## Capturas de pantalla

### Inicio: películas populares (`/`)

Listado de las películas más populares obtenidas de TMDB. Cada tarjeta enlaza a su página de detalle.

![Página de inicio con películas populares](docs/screenshots/home.png)

### Búsqueda de películas (`/search`)

Formulario de búsqueda por título; los resultados se muestran con el mismo componente `MovieCard`.

![Búsqueda de películas por título](docs/screenshots/search.png)

### Detalle de una película (`/movie/:id`)

Póster, sinopsis, calificación, fecha de estreno y duración, obtenidos a partir del `id` de la ruta con `useParams`.

![Detalle de una película](docs/screenshots/detail.png)

### Vista móvil

La interfaz se adapta a pantallas pequeñas.

<p align="center">
  <img src="docs/screenshots/home-mobile.png" alt="Vista móvil de la página de inicio" width="300">
</p>

---

## Tecnologías utilizadas

* React
* React Router DOM
* Vite
* JavaScript (ES6+)
* Fetch API
* CSS
* TMDB API

---

## Estructura del proyecto

```bash id="spa1"
src/
│
├── pages/
│   ├── Home.jsx
│   ├── MovieDetail.jsx
│   └── Search.jsx
│
├── components/
│   └── MovieCard.jsx
│
├── services/
│   └── api.js
│
├── App.jsx
├── main.jsx
└── App.css
```

---

## API utilizada

Se ha utilizado la API de The Movie Database (TMDB):

https://www.themoviedb.org/

Para su uso es necesario:

1. Crear una cuenta
2. Obtener una API Key
3. Añadirla en `services/api.js`


---

## Instalación

```bash id="spa3"
npm install
```

---

## Ejecución del proyecto

```bash id="spa4"
npm run dev
```

Abrir en el navegador:

```bash id="spa5"
http://localhost:5173
```

---

## Uso de la aplicación

* `/` → Muestra películas populares
* `/search` → Permite buscar películas
* `/movie/:id` → Muestra el detalle de una película

---

## Navegación con React Router

La aplicación utiliza React Router DOM para gestionar las rutas en el cliente:

* BrowserRouter para envolver la aplicación
* Routes y Route para definir las páginas
* useParams para obtener parámetros dinámicos
* Link y NavLink para navegación

Ejemplo:

```jsx id="spa6"
<Route path="/movie/:id" element={<MovieDetail />} />
```

---

## Renderizado en cliente (SPA)

Este proyecto utiliza renderizado en cliente, lo que implica:

* Uso de useEffect para obtener datos
* Actualización dinámica de la interfaz sin recargar la página
* Navegación fluida entre vistas

Ejemplo:

```jsx id="spa7"
useEffect(() => {
  getPopularMovies().then((data) => setMovies(data.results));
}, []);
```

---

## Decisiones técnicas

* Separación de lógica en `services/api.js`
* Uso de componentes reutilizables (`MovieCard`)
* Organización en carpetas por tipo (pages, components, services)
* Uso de rutas dinámicas para el detalle de películas


---

## Notas

Este proyecto cumple con los requisitos de la práctica:

* Uso de React
* Implementación de rutas con React Router
* Navegación entre páginas
* Consumo de API externa
* Renderizado en cliente (SPA)

---
