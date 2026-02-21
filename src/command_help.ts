// src/command_help.ts
import { State } from "./state.js";
import { commands } from "./commands.js";

export async function commandHelp(_state: State): Promise<void> {
  console.log("Available commands:");
  Object.values(commands).forEach(cmd => {
    console.log(`${cmd.name}: ${cmd.description}`);
  });
}
