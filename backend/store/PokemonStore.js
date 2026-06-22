// require() importa código de otro archivo. Aquí traemos la clase Pokemon.
const Pokemon = require("../models/Pokemon");

// ============================================================
// CLASE PokemonStore (almacén de datos EN MEMORIA)
// ------------------------------------------------------------
// Se encarga de guardar y consultar los Pokémon. Los datos viven
// solo en la memoria RAM mientras el servidor está encendido: si el
// servidor se reinicia, la información se pierde (no hay base de datos).
// ============================================================
class PokemonStore {
  constructor() {
    // Objeto de JavaScript que funciona como un "diccionario":
    // la clave es el id del Pokémon y el valor es el objeto Pokemon.
    this.pokemons = {};
  }

  // Guarda un Pokémon a partir de datos planos.
  save(data) {
    // Creamos una instancia de la clase Pokemon (POO).
    const pokemon = new Pokemon(data);
    // isNew indica si NO existía antes (true = nuevo, false = ya estaba).
    const isNew = !this.pokemons[pokemon.id];
    // Lo guardamos usando su id como clave. Si ya existía, lo reemplaza.
    this.pokemons[pokemon.id] = pokemon;
    return { pokemon, isNew };
  }

  // Indica si un id ya está guardado. Boolean() lo convierte en true/false.
  has(id) {
    return Boolean(this.pokemons[id]);
  }

  // Devuelve un Pokémon por su id, o null si no existe.
  get(id) {
    return this.pokemons[id] || null;
  }

  // Object.values() devuelve un arreglo con todos los Pokémon guardados.
  list() {
    return Object.values(this.pokemons);
  }

  // GETTER: cuenta cuántos Pokémon hay guardados.
  // Object.keys() devuelve un arreglo con todas las claves (los id).
  get size() {
    return Object.keys(this.pokemons).length;
  }
}

module.exports = PokemonStore;
