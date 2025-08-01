import { State } from "../state/state.js";

export async function commandHelp(state: State) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    for (const command in state.registry) {
        const cliCommand = state.registry[command];
        console.log(`${cliCommand.name}: ${cliCommand.description}`);
    }
}