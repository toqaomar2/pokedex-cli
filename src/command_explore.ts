// src/command_explore.ts
import type { State } from "./state.js";

export const commandExplore = async (state: State, ...args: string[]) => {
  if (args.length === 0) {
    console.log("Usage: explore <location_area>");
    return;
  }
  const areaName = args.join("-");
  console.log(`Exploring ${areaName}...`);
  try {
    const location = await state.pokeapi.fetchLocation(areaName);
    console.log("Found Pokemon:");
    location.pokemon_encounters.forEach((p) => {
      console.log(" -", p.pokemon.name);
    });
  } catch (err: any) {
    console.log("Error:", err.message ?? err);
  }
};
