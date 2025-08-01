import { State } from "../state/state.js";

export async function commandMap(state: State) {
    try {
        const locations = await state.api.fetchLocationAreas();
        for (const location of locations) {
            console.log(location.name);
        }
    } catch (err) {
        if (err instanceof Error) {
            console.log(err.message);
        } else {
            console.log("An unknown error occurred.");
        }
    }
}

export async function commandMapB(state: State) {
    try {
        const locations = await state.api.fetchLocationAreas(false);
        for (const location of locations) {
            console.log(location.name);
        }
    } catch (err) {
        if (err instanceof Error) {
            console.log(err.message);
        } else {
            console.log("An unknown error occurred.");
        }
    }
}
