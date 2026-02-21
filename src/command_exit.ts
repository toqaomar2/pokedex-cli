// src/command_exit.ts
import { State } from "./state.js";

export async function commandExit(_state: State): Promise<void> {
  console.log("Goodbye!");
  process.exit(0);
}
