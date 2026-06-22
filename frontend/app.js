// ============================================================
// CONFIGURACIÓN DE LAS URL BASE
// ------------------------------------------------------------
// Una "URL base" es la parte fija de una dirección de API. La
// guardamos en una constante para no repetirla en todo el código
// y para poder cambiarla en un solo lugar si algún día cambia.
// ============================================================

// URL base de la API gratuita de Pokémon (PokeAPI).
const BASE_URL = "https://pokeapi.co/api/v2";

// URL base de NUESTRO backend hecho con Node.js (corre en el puerto 3000).
const BACKEND_URL = "http://localhost:3000";

// Cantidad de Pokémon que pedimos por página cada vez.
const PAGE_SIZE = 24;

// ============================================================
// REFERENCIAS AL DOM
// ------------------------------------------------------------
// document.getElementById busca un elemento del HTML por su id
// y nos devuelve una referencia para poder manipularlo desde JS.
// ============================================================
const grid = document.getElementById("grid");
const status = document.getElementById("status");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const resetButton = document.getElementById("resetButton");
const loadMoreButton = document.getElementById("loadMoreButton");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");

// Variable que recuerda desde qué posición seguimos pidiendo Pokémon.
// La paginación de la API usa "offset" (desplazamiento) y "limit" (límite).
let offset = 0;

// ============================================================
// FUNCIONES AUXILIARES
// ============================================================

// Arma la URL completa uniendo la URL base con la ruta que recibimos.
// Ejemplo: buildUrl("pokemon/25") => "https://pokeapi.co/api/v2/pokemon/25"
function buildUrl(path) {
  return `${BASE_URL}/${path}`;
}

// Muestra un mensaje de estado al usuario (cargando, error, etc.).
// El segundo parámetro permite pintar el texto en rojo si es un error.
function setStatus(message, isError) {
  status.textContent = message;
  status.classList.toggle("status--error", Boolean(isError));
}

// Inserta un "spinner" (rueda que gira) para indicar que algo está cargando.
function showSpinner() {
  grid.insertAdjacentHTML("beforeend", '<div class="spinner" id="spinner"></div>');
}

// Quita el spinner del DOM cuando termina la carga.
function hideSpinner() {
  const spinner = document.getElementById("spinner");
  if (spinner) {
    spinner.remove();
  }
}

// Devuelve la mejor imagen disponible del Pokémon.
// Usamos el operador || para ir probando opciones: si la primera no
// existe, pasa a la siguiente, y al final una imagen por defecto.
function getArtwork(pokemon) {
  const other = pokemon.sprites.other;
  return (
    other["official-artwork"].front_default ||
    pokemon.sprites.front_default ||
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png"
  );
}

// Genera el HTML de las etiquetas de tipo (fuego, agua, etc.).
// .map() transforma cada tipo en un fragmento de HTML y .join("")
// une todos los fragmentos en un solo texto.
function typesMarkup(types) {
  return types
    .map((entry) => {
      const name = entry.type.name;
      return `<span class="type type--${name}">${name}</span>`;
    })
    .join("");
}

// Crea una tarjeta (card) para un Pokémon y la agrega a la grilla.
function renderCard(pokemon) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <span class="card__id">#${String(pokemon.id).padStart(3, "0")}</span>
    <img class="card__img" src="${getArtwork(pokemon)}" alt="${pokemon.name}" loading="lazy" />
    <h3 class="card__name">${pokemon.name}</h3>
    <div class="types">${typesMarkup(pokemon.types)}</div>
  `;
  // EVENTO DEL DOM: al hacer clic en la tarjeta abrimos el detalle.
  card.addEventListener("click", () => openDetail(pokemon));
  grid.appendChild(card);
}

// ============================================================
// FUNCIONES ASÍNCRONAS + FETCH + PROMESAS
// ------------------------------------------------------------
// "async" marca una función como asíncrona: dentro de ella podemos
// usar "await" para esperar a que una promesa termine.
// fetch() hace una petición HTTP y devuelve una PROMESA.
// ============================================================

// Pide la información de UN Pokémon por su id o su nombre.
async function fetchPokemon(idOrName) {
  // await pausa la función hasta que la respuesta llegue.
  const response = await fetch(buildUrl(`pokemon/${idOrName}`));
  // response.ok es false si el servidor respondió con un error (404, etc.).
  if (!response.ok) {
    throw new Error(`No se encontró el Pokémon "${idOrName}"`);
  }
  // .json() también devuelve una promesa, por eso usamos await/return.
  return response.json();
}

// Pide la LISTA de Pokémon de la página actual usando limit y offset.
async function fetchPage() {
  const response = await fetch(buildUrl(`pokemon?limit=${PAGE_SIZE}&offset=${offset}`));
  if (!response.ok) {
    throw new Error("No se pudo cargar la lista de Pokémon");
  }
  return response.json();
}

// Carga una página de Pokémon y la dibuja en pantalla.
async function loadPage() {
  loadMoreButton.disabled = true;
  setStatus("Cargando Pokémon...");
  showSpinner();

  // try/catch/finally maneja los errores de las promesas:
  // - try: lo que intentamos hacer.
  // - catch: qué hacer si algo falla.
  // - finally: se ejecuta siempre, salga bien o mal.
  try {
    const page = await fetchPage();

    // La lista solo trae nombre y URL, así que pedimos el detalle de cada uno.
    // .map() crea un arreglo de promesas (una petición por Pokémon).
    const detailRequests = page.results.map((item) => fetchPokemon(item.name));

    // Promise.all() espera a que TODAS las promesas terminen en paralelo
    // y devuelve un arreglo con todos los resultados.
    const pokemons = await Promise.all(detailRequests);

    hideSpinner();
    pokemons.forEach(renderCard);

    // Avanzamos el offset para que la próxima carga traiga los siguientes.
    offset += PAGE_SIZE;
    setStatus(`Mostrando ${grid.querySelectorAll(".card").length} de ${page.count} Pokémon`);
    // Si ya mostramos todos, ocultamos el botón "Cargar más".
    loadMoreButton.classList.toggle("hidden", offset >= page.count);
  } catch (error) {
    hideSpinner();
    setStatus(error.message, true);
  } finally {
    loadMoreButton.disabled = false;
  }
}

// Busca un Pokémon puntual por nombre o número y muestra su detalle.
async function searchPokemon(term) {
  setStatus(`Buscando "${term}"...`);
  grid.innerHTML = "";
  showSpinner();
  loadMoreButton.classList.add("hidden");

  try {
    // toLowerCase() y trim() limpian el texto que escribió el usuario.
    const pokemon = await fetchPokemon(term.toLowerCase().trim());
    hideSpinner();
    renderCard(pokemon);
    setStatus(`Resultado para "${term}"`);
    openDetail(pokemon);
  } catch (error) {
    hideSpinner();
    setStatus(error.message, true);
  }
}

// ============================================================
// VENTANA DE DETALLE (MODAL)
// ============================================================

// Abre el modal con la información completa del Pokémon elegido.
function openDetail(pokemon) {
  // El stat más alto posible en la API es 255; lo usamos para calcular
  // qué tan llena va la barra de cada estadística (en porcentaje).
  const maxStat = 255;
  const statsMarkup = pokemon.stats
    .map((entry) => {
      const value = entry.base_stat;
      const percent = Math.min((value / maxStat) * 100, 100);
      return `
        <div class="stat">
          <span class="stat__label">${entry.stat.name}</span>
          <span class="stat__value">${value}</span>
          <span class="stat__bar"><span class="stat__fill" style="width:${percent}%"></span></span>
        </div>
      `;
    })
    .join("");

  // Construimos el contenido del modal. height y weight vienen en
  // decímetros y hectogramos, por eso dividimos entre 10.
  modalBody.innerHTML = `
    <div class="detail">
      <div class="detail__header">
        <img class="detail__img" src="${getArtwork(pokemon)}" alt="${pokemon.name}" />
        <div class="detail__id">#${String(pokemon.id).padStart(3, "0")}</div>
        <div class="detail__name">${pokemon.name}</div>
        <div class="detail__meta">
          <span>Altura: ${pokemon.height / 10} m</span>
          <span>Peso: ${pokemon.weight / 10} kg</span>
        </div>
        <div class="types">${typesMarkup(pokemon.types)}</div>
      </div>
      <div class="stats">${statsMarkup}</div>
      <button class="save-button" id="saveButton" type="button">Guardar en el backend</button>
    </div>
  `;
  modal.classList.remove("hidden");

  // EVENTO DEL DOM: el botón "Guardar" envía el Pokémon a nuestro backend.
  const saveButton = document.getElementById("saveButton");
  saveButton.addEventListener("click", () => savePokemon(pokemon));
}

// ============================================================
// GUARDAR EN EL BACKEND PROPIO (Node.js)
// ------------------------------------------------------------
// Enviamos el Pokémon seleccionado con fetch usando el método POST.
// El backend lo guarda en memoria y muestra un mensaje EN LA TERMINAL
// (no esperamos ninguna respuesta visible en el navegador).
// ============================================================
async function savePokemon(pokemon) {
  // Armamos solo los datos que queremos guardar (un objeto plano).
  const payload = {
    id: pokemon.id,
    name: pokemon.name,
    types: pokemon.types.map((entry) => entry.type.name),
    height: pokemon.height,
    weight: pokemon.weight,
    image: getArtwork(pokemon),
  };

  // POST envía datos al servidor. JSON.stringify convierte el objeto
  // de JavaScript en texto JSON para poder mandarlo por la red.
  await fetch(`${BACKEND_URL}/pokemon`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

// Cierra el modal agregándole la clase que lo oculta.
function closeModal() {
  modal.classList.add("hidden");
}

// Vuelve al estado inicial: limpia la búsqueda y recarga desde el principio.
function resetView() {
  searchInput.value = "";
  grid.innerHTML = "";
  offset = 0;
  loadMoreButton.classList.remove("hidden");
  loadPage();
}

// ============================================================
// REGISTRO DE EVENTOS DEL DOM
// ------------------------------------------------------------
// addEventListener "escucha" una acción del usuario (clic, envío de
// formulario, tecla) y ejecuta una función cuando ocurre.
// ============================================================

// EVENTO submit: cuando se envía el formulario de búsqueda.
searchForm.addEventListener("submit", (event) => {
  // preventDefault evita que la página se recargue al enviar el formulario.
  event.preventDefault();
  const term = searchInput.value.trim();
  if (term) {
    searchPokemon(term);
  }
});

// EVENTO click: botón para reiniciar la vista.
resetButton.addEventListener("click", resetView);

// EVENTO click: botón para cargar más Pokémon.
loadMoreButton.addEventListener("click", loadPage);

// EVENTO click: si se hace clic en el fondo oscuro o en la "X", cierra el modal.
// Esos elementos tienen el atributo data-close en el HTML.
modal.addEventListener("click", (event) => {
  if (event.target.hasAttribute("data-close")) {
    closeModal();
  }
});

// EVENTO keydown: si se presiona la tecla Escape, cierra el modal.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// EVENTO DOMContentLoaded: se dispara cuando el HTML terminó de cargar.
// Aquí arrancamos la app pidiendo la primera página de Pokémon.
document.addEventListener("DOMContentLoaded", loadPage);
