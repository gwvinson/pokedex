import { State } from "../state/state.js";
import { Pokemon } from "src/model/pokemon.js";

export async function commandPokedex(state: State) {
    try {
        console.log("Your Pokedex:");
        
        for (const entry in state.pokedex) {
            const pokemon = state.pokedex[entry];

            if (pokemon === undefined) {
                throw new Error(`Pokedex data for ${entry} is corrupt! You have not caught them all...`);
            }

            console.log(` - ${pokemon.name}`);
        }
    } catch (err) {
        if (err instanceof Error) {
            console.log(err.message);
        } else {
            console.log("An unknown error occurred.");
        }
    }
}