import { State } from "../state/state.js";

export async function commandExplore(state: State, locationName: string) {
    try {
        const pokemonInArea = await state.api.fetchLocationAreaPokemon(locationName);
        for (const pokemon of pokemonInArea) {
            console.log(" - " + pokemon);
        }
    } catch (err) {
        if (err instanceof Error) {
            console.log(err.message);
        } else {
            console.log("An unknown error occurred.");
        }
    }
}