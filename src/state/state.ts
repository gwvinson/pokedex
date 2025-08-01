import { createInterface, type Interface } from "node:readline";
import { stdin, stdout } from "node:process";
import { getCommands } from "../commands/command.registry.js";
import { PokeAPI } from "../poke_api.js";
import { Pokemon } from "src/model/pokemon.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    interface: Interface,
    registry: Record<string, CLICommand>,
    pokedex: Record<string, Pokemon>,
    api: PokeAPI,
}

export function initState(): State {
    // Create the repl interface.
    const repl = createInterface({
        input: stdin,
        output: stdout,
        prompt: "Pokedex > ",
    });

    // Instantiate the repl commands.
    const commands = getCommands();

    return {
        interface: repl,
        registry: commands,
        pokedex: {},
        api: new PokeAPI(),
    };
}