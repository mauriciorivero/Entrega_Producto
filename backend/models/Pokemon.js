// ============================================================
// CLASE Pokemon (Programación Orientada a Objetos)
// ------------------------------------------------------------
// Una CLASE es un "molde" para crear objetos. Cada objeto creado
// con esta clase (cada "instancia") representa un Pokémon con sus
// propios datos (atributos) y sus propias acciones (métodos).
// ============================================================
class Pokemon {
  // El "constructor" es el método especial que se ejecuta al crear
  // un nuevo Pokémon con "new Pokemon({...})". Recibe los datos y los
  // guarda en "this", que se refiere al objeto que se está creando.
  constructor({ id, name, types, height, weight, image }) {
    this.id = id;
    this.name = name;
    // Si "types" no es un arreglo, guardamos uno vacío para evitar errores.
    this.types = Array.isArray(types) ? types : [];
    this.height = height;
    this.weight = weight;
    this.image = image;
    // Guardamos la fecha y hora exacta en que se creó este objeto.
    this.savedAt = new Date();
  }

  // GETTER: se usa como si fuera un atributo (pokemon.label), pero en
  // realidad calcula y devuelve un valor. Arma una etiqueta legible.
  get label() {
    return `#${String(this.id).padStart(3, "0")} ${this.name}`;
  }

  // MÉTODO: una función que pertenece al objeto. Devuelve un texto
  // descriptivo del Pokémon, usado para mostrarlo en la terminal.
  describe() {
    const typeList = this.types.length ? this.types.join(", ") : "sin tipo";
    return `${this.label} (${typeList}) - ${this.height / 10} m, ${this.weight / 10} kg`;
  }

  // Devuelve una versión "limpia" del objeto como datos planos.
  // Node llama a toJSON() automáticamente al convertir a texto JSON.
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      types: this.types,
      height: this.height,
      weight: this.weight,
      image: this.image,
      savedAt: this.savedAt.toISOString(),
    };
  }
}

// Exportamos la clase para poder usarla (importarla) en otros archivos.
module.exports = Pokemon;
