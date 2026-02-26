Simple Coffee Listing

Aplicación desarrollada con React + Vite basada en el desafío de devChallenges.

Este proyecto transforma un diseño estático en una aplicación dinámica que consume datos reales desde una API y gestiona estados globales, filtros interactivos y mejoras de experiencia de usuario.

## Integrantes

| Nombre | GitHub |
|--------|--------|
| Stiven Mora Barcenas | (https://github.com/stivenn18) |
| Jose Jhardiher Giraldo Muñoz| (https://github.com/MunGZar) |

##  Capturas de Pantalla

| Vista de Todos los productos | Vista de Disponible ahora |
|------------------------------|----------------------------|
| ![](./screenshots/screenshot.png) | ![](./screenshots/screenshot2.png) |

---

##  Cómo ejecutar el proyecto

### Prerrequisitos

Asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) 
- [npm](https://www.npmjs.com/) 

Para verificar tus versiones:

```bash
node --version   
npm --version    
```

### Instalación paso a paso

```bash
# 1. Clona el repositorio en tu computadora
git clone https://github.com/stivenn18/simple-coffee.git

# 2. Entra a la carpeta del proyecto
cd simple-coffee

# 3. Instala todas las dependencias
npm install

# 4. Inicia el servidor de desarrollo
npm run dev
```

Luego abre tu navegador en **http://localhost:5173** y verás la aplicación funcionando. 

### Otros comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor local con recarga automática (HMR) |
| `npm run build` | Genera la versión optimizada para producción en `/dist` |
| `npm run preview` | Previsualiza localmente la build de producción |

---

##  Objetivos de Aprendizaje Cubiertos

Este proyecto fue desarrollado para practicar y demostrar:

| Tema | Descripción | Dónde se aplica |
|------|-------------|-----------------|
| **Tema 1.2** | Configuración de entornos modernos con **Vite** | `vite.config.js`, `package.json` |
| **Tema 1.3** | Creación de **Componentes Funcionales** y uso de **Props** | `Card.jsx`, `List.jsx`, `FilterBar.jsx` |
| **Tema 1.3** | **Renderizado Condicional** y manejo de **Listas + Keys** | `List.jsx` con `.map()` y `key={coffee.id}` |
| **Tema 1.4** | Efectos secundarios con **`useEffect`** y estado con **`useState`** | `App.jsx` — fetch de datos y gestión de filtros |

---

##  Arquitectura de Componentes

```
simple-coffee-listing/
│
├── index.html                  ← HTML base, carga Google Fonts
├── vite.config.js              ← Configuración de Vite + plugin React
├── package.json                ← Dependencias y scripts
│
└── src/
    ├── main.jsx                ← Entry point: monta <App /> en el DOM
    ├── index.css               ← Estilos globales, variables CSS, responsive
    │
    ├ 
    │
    └── components/
        ├── App.jsx             ← Componente raíz: estado global, fetch, lógica de filtros
        ├── Card.jsx            ← Tarjeta reutilizable de café (recibe todos los datos por props)
        ├── FilterBar.jsx       ← Barra de filtros (estado controlado desde el padre)
        ├── List.jsx            ← Mapea datos y renderiza Cards; gestiona loading/empty/error
        └── SkeletonCard.jsx    ← Tarjeta placeholder animada durante la carga(esta la puse para que se muestra mientras los     productos se están cargando, esto mejora la experiencia del usuario al mostrar una estructura visual temporal en lugar de una pantalla vacía.)
```

### Flujo de datos (Lifting State Up)

```
App.jsx  ──── filter (estado) ────▶  FilterBar.jsx
         ──── coffees filtrados ────▶  List.jsx ──▶ Card.jsx (×N)
         ◀─── onFilterChange ────────  FilterBar.jsx
```

El estado `filter` vive en `App.jsx` (componente padre) y se comparte hacia abajo mediante props, implementando correctamente el patrón **Lifting State Up**.

---

##  Funcionalidades Implementadas

### Requerimientos base 

- **Consumo de API real** — `fetch` dentro de `useEffect` desde el repositorio de devChallenges
- **Componente `Card`** — recibe por props: imagen, nombre, precio, rating, votos y popularidad
- **Componente `List`** — mapea el array de datos y renderiza una `Card` por cada café
- **Componente `FilterBar`** — tres filtros: *Todos*, *Disponible ahora*, *Demo agotada*
- **Lifting State Up** — el filtro activo se gestiona en `App` y afecta la lista globalmente
- **Renderizado condicional** — badge "★ POPULAR", indicador de disponibilidad, precio "N/A"

### Plus implementados 

- **Skeleton Loading** — 6 tarjetas esqueleto con animación `shimmer` mientras carga la API
- **Empty State** — mensaje amigable + botón para limpiar filtro si no hay resultados
- **Diseño 100% Responsive** — funciona en móvil, tablet y desktop con CSS Grid puro

### Extras técnicos 

- **`AbortController`** — cancela el fetch si el componente se desmonta (evita memory leaks)
- **`useMemo`** — el filtrado de la lista está optimizado para no recalcularse innecesariamente
- **Accesibilidad** — atributos `role`, `aria-label`, `aria-pressed` y `loading="lazy"` en imágenes

---

##  Stack Tecnológico

| Tecnología | Versión | Uso |
|------------|---------|-----|
| [React](https://react.dev/) | 18.x | UI con componentes funcionales y hooks |
| [Vite](https://vitejs.dev/) | 5.x | Entorno de desarrollo y bundler (NO CRA) |
| CSS Puro | — | Estilos, Grid, Flexbox, animaciones, media queries |
| [Google Fonts](https://fonts.google.com/) | — | DM Serif Display + Syne |

**Hooks de React utilizados:**

```js
useState   // Estado local: coffees, loading, filter
useEffect  // Fetch de datos a la API al montar el componente
useMemo    // Optimización del filtrado de la lista
```

---

##  API 

Los datos se obtienen desde el repositorio oficial del reto:

```
GET "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json"



Sin librerías externas de estilos ni gestión de estado. **Todo construido con React puro y CSS nativo.**

---