# ☕ Simple Coffee Listing

Aplicación frontend desarrollada con **React 19 + Vite** basada en el reto de [devChallenges.io](https://devchallenges.io). Incluye autenticación con sesión persistida, catálogo dinámico consumido desde una API pública, filtros interactivos y experiencia de usuario cuidada.

---

## 👥 Integrantes

| Nombre | GitHub |
|--------|--------|
| Stiven Mora Bárcenas | [@stivenn18](https://github.com/stivenn18) |
| Jose Jhardiher Giraldo Muñoz | [@MunGZar](https://github.com/MunGZar) |

---

## 📸 Capturas de Pantalla

| Pantalla de login | Catálogo completo |
|-------------------|-------------------|
| ![Login](./screenshots/screenshot.png) | ![Catálogo](./screenshots/screenshots2.png) |

---

## 🚀 Instalación y ejecución

### Prerrequisitos

- [Node.js](https://nodejs.org/) v18 o superior
- [npm](https://www.npmjs.com/) v9 o superior

Verifica tus versiones con:

```bash
node --version
npm --version
```

### Pasos

```bash
# 1. Clona el repositorio
git clone https://github.com/stivenn18/simple-coffee.git

# 2. Entra a la carpeta del proyecto
cd simple-coffee

# 3. Instala las dependencias
npm install

# 4. Inicia el servidor de desarrollo
npm run dev
```

Abre tu navegador en **http://localhost:5173**

> Al iniciar verás la pantalla de **Login**. Usa las credenciales de demo para acceder al catálogo.

### Credenciales de demo

| Campo | Valor |
|-------|-------|
| Email | `admin@simplecoffee.com` |
| Contraseña | `cafe123` |

### Comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor local con HMR (recarga automática) |
| `npm run build` | Genera la build optimizada en `/dist` |
| `npm run preview` | Previsualiza la build de producción localmente |
| `npm run lint` | Ejecuta ESLint sobre todo el proyecto |

---

## 🗂️ Estructura del proyecto

```
simple-coffee/
├── index.html                        ← HTML base, punto de entrada
├── vite.config.js                    ← Configuración de Vite + plugin React
├── package.json                      ← Dependencias y scripts
├── eslint.config.js                  ← Reglas de linting
├── public/                           ← Archivos estáticos públicos
├── screenshots/                      ← Capturas de pantalla del proyecto
│
└── src/
    ├── main.jsx                      ← Entry point: inicializa auth y monta <Root />
    ├── App.jsx                       ← Componente raíz: rutas protegidas, fetch, filtros
    ├── index.css                     ← Estilos globales, variables CSS, responsive
    ├── assets/                       ← Iconos y recursos estáticos
    │
    ├── context/
    │   └── AuthContext.jsx           ← Contexto + lógica interna de autenticación
    │
    ├── hooks/
    │   └── useAuth.js                ← Hook público para consumir el contexto de auth
    │
    ├── pages/
    │   └── Login.jsx                 ← Pantalla de inicio de sesión
    │
    └── components/
        ├── Card.jsx                  ← Tarjeta individual de café
        ├── FilterBar.jsx             ← Barra de filtros (controlada desde el padre)
        ├── List.jsx                  ← Grilla: gestiona loading, empty state y cards
        └── SkeletonCard.jsx          ← Tarjeta placeholder animada durante la carga
```

---

## 🧩 Jerarquía de componentes

```
Root  (main.jsx — inicializa useAuthLogic)
└── AuthProvider  (provee contexto a todo el árbol)
    └── App
        ├── [sin sesión] → Login
        │     └── useAuth()  ← consume login, loading, error
        │
        └── [con sesión] → Catálogo
              ├── useAuth()  ← consume user, logout, isAuthenticated
              ├── FilterBar  ← recibe: activeFilter, onFilterChange
              └── List       ← recibe: coffees, loading, filter, onClearFilter
                    ├── SkeletonCard  ← se renderiza (×9) mientras loading === true
                    ├── Card          ← se renderiza (×N) con los datos de cada café
                    └── [Empty State] ← se renderiza si coffees.length === 0
```

### Flujo de datos

```
Root
 └── useAuthLogic() → { user, login, logout, loading, error }
      └── AuthProvider (value={auth})
           └── App
                ├── useAuth() → isAuthenticated → decide qué renderizar
                ├── useAuth() → user, logout     → barra de bienvenida
                │
                ├── filter (estado local) ──────────▶ FilterBar
                ├── filteredCoffees (useMemo) ──────▶ List ──▶ Card ×N
                ◀── onFilterChange ─────────────────── FilterBar
                ◀── onClearFilter ──────────────────── List (empty state)
```

El estado de autenticación vive en `AuthContext` y se distribuye globalmente. El estado del catálogo (filtros, datos) vive en `App` y se distribuye hacia abajo mediante props — patrón **Lifting State Up**.

---

## 🔐 Autenticación con sessionStorage

El proyecto implementa un sistema de autenticación frontend con sesión persistida mediante **`sessionStorage`**, organizado en tres capas para mantener el código limpio y desacoplado.

### Arquitectura de la autenticación

```
AuthContext.jsx  ←─ define el contexto y la lógica (useAuthLogic)
      ↓
useAuth.js       ←─ hook público que cualquier componente puede importar
      ↓
Login.jsx        ←─ formulario que llama a login() desde useAuth
App.jsx          ←─ protege el catálogo verificando isAuthenticated
```

### Cómo funciona paso a paso

**1. Inicialización (`main.jsx`)**
Al arrancar la app, `useAuthLogic()` intenta leer `sc_user` de `sessionStorage`. Si existe una sesión previa guardada, el usuario queda autenticado automáticamente sin necesidad de volver a iniciar sesión.

**2. Login (`AuthContext.jsx → useAuthLogic`)**
Cuando el usuario envía el formulario, `login(email, password)` valida las credenciales. Si son correctas, serializa los datos del usuario y los guarda en `sessionStorage` bajo la clave `sc_user`:

```js
sessionStorage.setItem('sc_user', JSON.stringify({ email, nombre, rol }))
```

**3. Protección de ruta (`App.jsx`)**
`App` consume `isAuthenticated` desde `useAuth()`. Si es `false`, renderiza `<Login />`; si es `true`, renderiza el catálogo. No se usa ninguna librería de routing — la "protección" es un renderizado condicional simple.

**4. Logout (`AuthContext.jsx → useAuthLogic`)**
`logout()` elimina la entrada de `sessionStorage` y reinicia el estado del usuario a `null`, lo que hace que `App` vuelva a mostrar `<Login />` de forma inmediata.

```js
sessionStorage.removeItem('sc_user')
setUser(null)
```

### ¿Por qué sessionStorage y no cookies?

`sessionStorage` fue elegido intencionalmente para este proyecto de demostración porque:
- La sesión se cierra automáticamente al cerrar la pestaña del navegador.
- No requiere configurar cabeceras `Set-Cookie` ni un backend.
- Es suficiente para un catálogo frontend sin datos sensibles reales.

> En un proyecto con backend real, se reemplazaría `sessionStorage` por cookies `HttpOnly` gestionadas desde el servidor, lo que ofrece mayor seguridad contra ataques XSS.

---

## ✨ Funcionalidades

### Autenticación
- Pantalla de login con validación de campos y mensaje de error contextual
- Toggle para mostrar u ocultar la contraseña
- Spinner de carga durante la verificación (simula latencia de red)
- Sesión persistida en `sessionStorage` — sobrevive recargas de página
- Bienvenida personalizada con nombre del usuario y botón de cierre de sesión
- El fetch de la API solo se ejecuta cuando hay sesión activa

### Catálogo
- Consumo de API REST pública con `fetch` dentro de `useEffect`
- Componente `Card` con imagen, nombre, precio, rating, votos y badge de popularidad
- Filtros: *Todos*, *Disponible ahora*, *Agotado*
- Skeleton Loading: 9 tarjetas animadas con efecto shimmer mientras carga la API
- Empty State: mensaje contextual + botón para limpiar filtro si no hay resultados
- Fallback de imagen automático si una URL falla
- Animación de entrada escalonada en las cards al cargar
- Diseño 100% responsive: 3 columnas → 2 → 1 con CSS Grid puro

### Extras técnicos
- `AbortController` con timeout de 5s para evitar memory leaks
- `useMemo` para memorizar el filtrado de la lista
- `useCallback` en `login` y `logout` para evitar recreación innecesaria
- Accesibilidad: `role`, `aria-label`, `aria-pressed`, `loading="lazy"`

---

## 🛠️ Stack tecnológico

| Tecnología | Versión | Uso |
|------------|---------|-----|
| [React](https://react.dev/) | ^19.2.0 | UI, componentes funcionales, hooks y contexto |
| [Vite](https://vitejs.dev/) | ^7.3.1 | Entorno de desarrollo y bundler |
| CSS Puro | — | Variables custom, Grid, Flexbox, animaciones, media queries |

**Hooks de React utilizados:**

```js
useState     // Estado local: user, coffees, loading, filter, error, form
useEffect    // Fetch de datos cuando cambia isAuthenticated
useMemo      // Filtrado memorizado de la lista de cafés
useCallback  // Estabilidad de referencia en login, logout y clearError
useContext   // Consumo del AuthContext desde useAuth.js
```

---

## 🌐 API

```
GET https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json
```

Cada objeto del JSON incluye: `id`, `name`, `image`, `price`, `rating`, `votes`, `popular`, `available`.

---

## 🎯 Objetivos de aprendizaje cubiertos

| Tema | Concepto | Dónde se aplica |
|------|----------|-----------------|
| 1.2 | Configuración de entornos modernos con Vite | `vite.config.js`, `package.json` |
| 1.3 | Componentes funcionales y props | `Card`, `List`, `FilterBar`, `Login` |
| 1.3 | Renderizado condicional y listas con keys | `App.jsx`, `List.jsx` |
| 1.4 | `useEffect` para efectos secundarios | `App.jsx` — fetch protegido por auth |
| 1.4 | `useState` para gestión de estado local | `App`, `Card`, `Login`, `AuthContext` |
| 1.4 | `useMemo` y `useCallback` para optimización | `App.jsx`, `AuthContext.jsx` |
| 1.5 | Context API para estado global | `AuthContext.jsx`, `useAuth.js` |
| 1.5 | Custom hooks para lógica reutilizable | `useAuth.js` |
| 1.5 | Protección de vistas por autenticación | `App.jsx` — renderizado condicional |

---

> Proyecto desarrollado sin librerías externas de estilos ni gestión de estado — **React puro, CSS nativo y Context API.**
