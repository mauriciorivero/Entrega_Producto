# Pokédex — Proyecto educativo de JavaScript

Aplicación de práctica para estudiantes de programación en JavaScript. Consiste en una **Pokédex** que consume la API gratuita [PokeAPI](https://pokeapi.co/) desde un frontend hecho con HTML, CSS y JavaScript puro (sin frameworks), y un **backend propio en Node.js** (sin Express ni librerías externas) que guarda en memoria los Pokémon que el usuario selecciona.

## Descripción

El proyecto está dividido en dos partes:

- **Frontend:** muestra los Pokémon en tarjetas, permite buscarlos por nombre o número, ver su detalle (tipos, estadísticas, altura y peso) y enviar el Pokémon elegido al backend con un botón "Guardar".
- **Backend:** un servidor en Node.js que recibe el Pokémon seleccionado, lo guarda en un objeto en memoria y muestra un mensaje **en la terminal** (no devuelve una respuesta visible en el navegador).

## Conceptos que se aprenden

### Frontend
- **Eventos del DOM** — `addEventListener` con `click`, `submit`, `keydown` y `DOMContentLoaded`.
- **fetch** — peticiones HTTP a una API.
- **Funciones asíncronas** — uso de `async` / `await`.
- **Manejo de la URL base** de APIs gratuitas con constantes y una función que arma las rutas.
- **Promesas** — `.json()`, `Promise.all()` y `try / catch / finally`.

### Backend
- **Programación Orientada a Objetos (POO)** — clases, constructor, atributos, métodos y *getters*.
- **Manejo y almacenamiento de datos** usando únicamente Node.js y funciones de JavaScript (objeto en memoria, `Object.values`, `Object.keys`).

## Estructura del proyecto

```
Entrega_Producto/
├── README.md
├── frontend/
│   ├── index.html        # Estructura de la página (Pokédex y modal)
│   ├── styles.css        # Estilos visuales
│   └── app.js            # Lógica: fetch, eventos, promesas y guardado
└── backend/
    ├── server.js         # Servidor HTTP (clase PokedexServer)
    ├── models/
    │   └── Pokemon.js    # Clase Pokemon (POO)
    └── store/
        └── PokemonStore.js  # Almacén de datos en memoria
```

## Requisitos previos

- [Node.js](https://nodejs.org/) instalado (versión 18 o superior).
- Un navegador web moderno (Chrome, Firefox, Edge, etc.).
- Conexión a internet (para consultar la PokeAPI).

> No es necesario instalar dependencias: el proyecto no usa `npm install` ni librerías externas.

## Instalación y ejecución

El proyecto necesita **dos procesos corriendo al mismo tiempo**: el backend y el frontend. Abre **dos terminales** (o dos pestañas de terminal).

### 1. Iniciar el backend

En la primera terminal:

```bash
cd backend
node server.js
```

Si todo está bien, verás:

```
Servidor Pokédex escuchando en http://localhost:3000
```

Deja esta terminal abierta. Aquí aparecerán los mensajes cada vez que se guarde un Pokémon.

### 2. Iniciar el frontend

El frontend debe servirse desde un servidor local (no se recomienda abrir el `index.html` con doble clic). En la segunda terminal:

```bash
cd frontend
python3 -m http.server 8000
```

Luego abre en el navegador:

```
http://localhost:8000
```

> Si no tienes Python, puedes usar cualquier servidor estático, por ejemplo:
> `npx serve` o la extensión **Live Server** de VS Code.

## Cómo usar la aplicación

1. Al abrir la página se cargan los primeros Pokémon. Usa **"Cargar más"** para ver más.
2. Escribe un nombre o número en el buscador y presiona **"Buscar"**.
3. Haz clic en cualquier tarjeta para abrir su **detalle**.
4. Dentro del detalle, presiona **"Guardar en el backend"**.
5. Observa la **terminal del backend**: ahí aparecerá el mensaje de que el Pokémon fue guardado, junto con la lista actual.

Ejemplo de mensaje en la terminal del backend:

```
----------------------------------------
[GUARDADO] #001 bulbasaur (grass, poison) - 0.7 m, 6.9 kg
Pokémon en memoria: 1
Lista actual: #001 bulbasaur
----------------------------------------
```

## Endpoints del backend

| Método | Ruta        | Descripción                                  |
|--------|-------------|----------------------------------------------|
| `POST` | `/pokemon`  | Guarda en memoria el Pokémon enviado.        |
| `GET`  | `/pokemon`  | Devuelve la lista de Pokémon guardados.      |

> Los datos se guardan **solo en memoria**: al reiniciar el servidor, la lista se vacía (no hay base de datos).

## Solución de problemas

**El backend muestra `El puerto 3000 ya está en uso`.**
Significa que ya hay otro servidor corriendo en ese puerto. Busca el proceso y ciérralo:

```bash
lsof -nP -tiTCP:3000 -sTCP:LISTEN   # muestra el PID
kill <PID>                           # cierra el proceso
```

Luego vuelve a ejecutar `node server.js`.

**El botón "Guardar" no hace nada.**
Verifica que el backend esté corriendo en `http://localhost:3000` (primera terminal).
