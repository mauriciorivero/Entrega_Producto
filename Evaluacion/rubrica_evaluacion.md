# Rúbrica de evaluación — Proyecto Frontend + Backend con API gratuita

## Descripción de la actividad

Cada estudiante debe **elegir una API gratuita distinta de la PokeAPI** (por ejemplo: API de clima, países, recetas, películas, animes, monedas, NASA, etc.) y construir una aplicación que:

1. **Consuma la API elegida** desde el frontend usando `fetch`.
2. **Muestre los datos** en pantalla.
3. Permita al usuario **seleccionar un elemento** y, mediante un **evento del frontend** (por ejemplo, un botón), **guardar un objeto de JavaScript personalizado** en un **backend propio hecho con Node.js** (sin frameworks ni librerías externas).
4. El backend debe **almacenar el objeto** y **mostrar un mensaje en la terminal** al guardarlo.

> El proyecto trabajado en clase (Pokédex) sirve como **referencia**, pero la entrega del estudiante debe usar **otra API** y datos diferentes.

## Instrucciones de uso de la rúbrica

- Cada criterio se evalúa según los niveles de logro descritos.
- La nota final es la **suma de los puntajes** obtenidos en cada criterio.
- Puntaje total: **100 puntos**.

| Rango de puntaje | Valoración        |
|------------------|-------------------|
| 90 – 100         | Excelente         |
| 75 – 89          | Sobresaliente     |
| 60 – 74          | Aceptable         |
| 0 – 59           | Debe mejorar      |

---

## Criterios de evaluación

### 1. Eventos del DOM (15 puntos)

Manejo de la interacción del usuario con `addEventListener` (clic, envío de formulario, teclado, carga de la página).

| Nivel | Puntaje | Descripción |
|-------|---------|-------------|
| Excelente | 13 – 15 | Implementa varios eventos del DOM correctamente (por ejemplo `click`, `submit`, `keydown`, `DOMContentLoaded`). Usa `preventDefault` cuando corresponde y la interacción es fluida y sin errores. |
| Aceptable | 8 – 12 | Implementa al menos un evento funcional (como el botón de guardar), pero faltan otros o hay pequeños errores de manejo. |
| Debe mejorar | 1 – 7 | Los eventos están mal implementados, no responden o generan errores. |
| No cumple | 0 | No implementa eventos del DOM. |

### 2. Uso de fetch y consumo de la API gratuita (20 puntos)

Consumo correcto de una API gratuita distinta de la PokeAPI, con manejo de la URL base.

| Nivel | Puntaje | Descripción |
|-------|---------|-------------|
| Excelente | 17 – 20 | Consume correctamente una API gratuita diferente. Maneja la **URL base** en una constante o función reutilizable, verifica la respuesta (`response.ok`) y muestra los datos obtenidos en pantalla. |
| Aceptable | 11 – 16 | Consume la API y muestra datos, pero no maneja bien la URL base o no valida la respuesta. |
| Debe mejorar | 1 – 10 | Intenta usar `fetch` pero la petición falla, no muestra datos o usa la misma PokeAPI. |
| No cumple | 0 | No usa `fetch` ni consume ninguna API. |

### 3. Funciones asíncronas (15 puntos)

Uso de `async` / `await` para manejar operaciones que toman tiempo.

| Nivel | Puntaje | Descripción |
|-------|---------|-------------|
| Excelente | 13 – 15 | Usa `async` / `await` de forma correcta y clara en todas las operaciones de red. El flujo del programa es ordenado y legible. |
| Aceptable | 8 – 12 | Usa `async` / `await`, pero con algún error menor o de forma inconsistente (mezcla innecesaria con `.then()`). |
| Debe mejorar | 1 – 7 | Intenta usar funciones asíncronas pero con errores que afectan el funcionamiento. |
| No cumple | 0 | No usa funciones asíncronas. |

### 4. Promesas y manejo de errores (15 puntos)

Comprensión de las promesas y control de errores con `try / catch / finally`.

| Nivel | Puntaje | Descripción |
|-------|---------|-------------|
| Excelente | 13 – 15 | Maneja correctamente las promesas (incluyendo `.json()` y, si aplica, `Promise.all()`). Controla los errores con `try / catch / finally` y muestra mensajes claros al usuario. |
| Aceptable | 8 – 12 | Maneja promesas básicas y captura errores, pero el control no es completo o los mensajes son poco claros. |
| Debe mejorar | 1 – 7 | Uso confuso de promesas o sin manejo de errores (la app se rompe ante un fallo). |
| No cumple | 0 | No demuestra comprensión de promesas. |

### 5. Servidor con Node.js (sin frameworks) (20 puntos)

Backend propio hecho únicamente con Node.js que recibe, almacena y registra el objeto enviado.

| Nivel | Puntaje | Descripción |
|-------|---------|-------------|
| Excelente | 17 – 20 | Crea un servidor con el módulo nativo `http` (sin Express ni librerías externas). Define rutas, recibe el objeto enviado desde el frontend, lo **almacena en memoria** y **muestra un mensaje en la terminal**. Maneja CORS y errores correctamente. |
| Aceptable | 11 – 16 | El servidor funciona y guarda el objeto, pero faltan detalles (manejo de CORS, validación, mensaje en terminal incompleto). |
| Debe mejorar | 1 – 10 | El servidor presenta errores, no guarda el objeto o usa librerías externas no permitidas. |
| No cumple | 0 | No implementa un backend en Node.js. |

### 6. Programación Orientada a Objetos (POO) (10 puntos)

Uso de clases para representar y administrar los datos en el backend.

| Nivel | Puntaje | Descripción |
|-------|---------|-------------|
| Excelente | 9 – 10 | Define al menos una **clase** con constructor, atributos y métodos. Crea instancias con `new` y organiza la lógica usando objetos (por ejemplo, un modelo y un almacén). |
| Aceptable | 6 – 8 | Usa clases, pero de forma básica o sin aprovechar métodos y atributos correctamente. |
| Debe mejorar | 1 – 5 | Intenta usar POO pero con errores conceptuales (clases sin uso real, todo en funciones sueltas). |
| No cumple | 0 | No aplica programación orientada a objetos. |

### 7. Integración frontend–backend (flujo completo) (5 puntos)

El evento del frontend efectivamente envía el objeto y el backend lo recibe y almacena.

| Nivel | Puntaje | Descripción |
|-------|---------|-------------|
| Excelente | 5 | El flujo completo funciona: el usuario selecciona un dato, dispara el evento, el frontend envía el objeto con `fetch` (POST) y el backend lo guarda y lo registra en la terminal. |
| Aceptable | 3 – 4 | El flujo funciona parcialmente (se envía pero no se guarda bien, o el mensaje no aparece). |
| Debe mejorar | 1 – 2 | El frontend y el backend no se comunican correctamente. |
| No cumple | 0 | No existe integración entre frontend y backend. |

---

## Resumen de puntajes

| # | Criterio | Puntaje máximo |
|---|----------|----------------|
| 1 | Eventos del DOM | 15 |
| 2 | Uso de fetch y consumo de la API | 20 |
| 3 | Funciones asíncronas | 15 |
| 4 | Promesas y manejo de errores | 15 |
| 5 | Servidor con Node.js (sin frameworks) | 20 |
| 6 | Programación Orientada a Objetos | 10 |
| 7 | Integración frontend–backend | 5 |
| | **Total** | **100** |

---

## Aspectos adicionales a considerar (no puntuables, pero valorados)

- El código está **comentado** y es legible.
- La interfaz es **clara y ordenada**.
- El proyecto incluye un **README** con instrucciones de instalación y ejecución.
- La API elegida es **distinta** a la usada en clase y se justifica su elección.

## Evidencias que debe entregar el estudiante

- Código fuente del **frontend** (HTML, CSS, JavaScript).
- Código fuente del **backend** (Node.js).
- Captura o video corto donde se vea el **mensaje en la terminal** al guardar el objeto.
- Nombre y enlace de la **API gratuita** utilizada.
