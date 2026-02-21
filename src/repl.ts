// src/repl.ts
import { commands } from "./commands.js";
import type { State } from "./state.js";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "Pokedex > ",
});

const state: State = {
  pokeapi: new (await import("./pokeapi.js")).PokeAPI(),
  nextLocationsURL: null,
  prevLocationsURL: null,
  pokedex: {},
};

export async function startREPL() {
  rl.prompt();
  rl.on("line", async (input) => {
    const [cmdName, ...args] = input.trim().split(" ");
    const command = commands[cmdName];
    if (!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }
    try {
      await command.callback(state, ...args);
    } catch (err: any) {
      console.log("Error:", err.message ?? err);
    }
    rl.prompt();
  });
}
