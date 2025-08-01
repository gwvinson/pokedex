import { State } from "../state/state.js";
import { Pokemon } from "src/model/pokemon.js";

export async function commandCatch(state: State, pokemonName: string) {
    try {
        console.log(`Throwing a Pokeball at ${pokemonName}...`);
        const pokemon = await state.api.fetchPokemon(pokemonName);
        const success = simulateCatch(pokemon);
        if (success) {
            console.log(`${pokemonName} was caught!`);
            state.pokedex[pokemonName] = pokemon;
        } else {
            console.log(`${pokemonName} escaped!`);
        }
    } catch (err) {
        if (err instanceof Error) {
            console.log(err.message);
        } else {
            console.log("An unknown error occurred.");
        }
    }
}

function calculateCatchChance(pokemon: Pokemon): number {
    const min_experience = 36;
    const max_experience = 351;
    const norm_min_experience = 0;
    const norm_max_experience = max_experience - min_experience;
    // The minimum base_experience in Pokemon is 36. This
    // normalizes the value.
    const adjExp = pokemon.base_experience - min_experience;

    // So how could we write a good algorithm to determine
    // success or failure. We could make the chance decrease
    // linearly with adjExp increases. Something like
    // at 0, there is a 90% success chance where at
    // 351 there is a 10% success chance.
    // So f(315) = 0.1 & f(0).
    // Evaluates to f(x) = -(4/1575)x + 0.9

    return (-4/1575) * adjExp + 0.9
}

function simulateCatch(pokemon: Pokemon): boolean {
    const chance = calculateCatchChance(pokemon);
    const roll = Math.random();
    return roll < chance;
}