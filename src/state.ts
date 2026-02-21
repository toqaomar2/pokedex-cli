import type { PokeAPI, PokemonData } from "./pokeapi.js";

export type State = {
  pokeapi: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokedex: Record<string, PokemonData>;
};

export function initState(pokeapi: PokeAPI): State {
  return {
    pokeapi,
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokedex: {},
  };
}
