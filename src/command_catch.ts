// src/command_catch.ts
import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a Pokémon name!");
    return;
  }
  const pokemonName = args[0].toLowerCase();
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const data = await state.pokeapi.fetchPokemon(pokemonName);

  const baseExp = data.base_experience ?? 50;
  const catchChance = Math.max(0.1, 1 - baseExp / 300);

  if (Math.random() < catchChance) {
    console.log(`${pokemonName} was caught!`);
    console.log("You may now inspect it with the inspect command.");
    state.pokedex[pokemonName] = data;
  } else {
    console.log(`${pokemonName} escaped!`);
  }
}
