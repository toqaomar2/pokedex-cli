// src/commands.ts
import type { CLICommand } from "./command.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapb.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js"; 
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export const commands: Record<string, CLICommand> = {
  explore: {
    name: "explore",
    description: "Explore a location",
    callback: commandExplore,
  },
  map: {
    name: "map",
    description: "Show next 20 locations",
    callback: commandMap,
  },
  mapb: {
    name: "mapb",
    description: "Show previous 20 locations",
    callback: commandMapBack,
  },
  exit: {
    name: "exit",
    description: "Exit the Pokedex",
    callback: commandExit,
  },
  help: {
    name: "help",
    description: "Show all commands",
    callback: commandHelp,
  },
 catch: {
    name: "catch",
    description: "Catch a Pokémon",
    callback: commandCatch,
  },
inspect: {
  name: "inspect",
  description: "Inspect a caught Pokemon",
  callback: commandInspect,
},
pokedex: {
  name: "pokedex",
  description: "List all caught Pokemon",
  callback: commandPokedex,
},

};
