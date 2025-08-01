import { State } from "../state/state.js";
import { Pokemon } from "src/model/pokemon.js";

export async function commandInspect(state: State, pokemonName: string) {
    try {
        const pokemon = state.pokedex[pokemonName];
        if (pokemon === undefined) {
            throw new Error(`${pokemonName} is not in your pokedex!`);
        }
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log("Stats:");
        for (const stat of pokemon.stats) {
            console.log(` -${stat.stat.name}: ${stat.base_stat}`);
        }
        console.log("Types:");
        for (const type of pokemon.types) {
            console.log(` - ${type.type.name}`);
        }
    } catch (err) {
        if (err instanceof Error) {
            console.log(err.message);
        } else {
            console.log("An unknown error occurred.");
        }
    }
}