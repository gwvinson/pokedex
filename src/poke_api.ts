import { ShallowLocationArea, LocationArea } from "./model/location_area.js";
import { Pokemon } from "./model/pokemon.js";
import { Cache } from "./poke_cache.js";

export class PokeAPI {
    private static readonly baseUrl = "https://pokeapi.co/api/v2";
    private readonly LOCATION_LIMIT = 20;
    #locationBatchCount: number = 0;
    #cache = new Cache(20_000);


    constructor() {}

    async fetchLocationAreas(next: boolean = true): Promise<ShallowLocationArea[]> {
        // If the call is attempting to fetch previous locations,
        // and location areas have been previously fetched, decrease
        // the locationBatchCount. If location areas have not been
        // previously fetched, throw an error.
        if (!next) {
            if (this.#locationBatchCount <= this.LOCATION_LIMIT) {
                throw new Error("you're on the first page");
            }
            this.#locationBatchCount = Math.max(
                0, 
                this.#locationBatchCount - this.LOCATION_LIMIT * 2
            );
        }
        
        // Check to see if the requested page is
        // cached. If so, return the cached page.
        const cached = this.#cache.get(`${this.#locationBatchCount}`);
        if (cached !== undefined) {
            return cached.val;
        }

        // Construct the Location endpoint URL.
        const url = new URL(
            `${PokeAPI.baseUrl}/location-area` +
            `?limit=${this.LOCATION_LIMIT}&offset=` +
            `${this.#locationBatchCount}`);

        try {
            // Request data from the server.
            const res = await this.#httpGet(url);

            // Return the formatted data.
            const data: { results: ShallowLocationArea[] } = await res.json();
            this.#cache.add(`${this.#locationBatchCount}`, data.results);

            // Increment the Locations paging batch count.
            if (next) {
                this.#locationBatchCount += 20;
            }

            return data.results;
        } catch (err) {
            // Throw an error to be displayed
            // in the REPL.
            if (err instanceof Error) {
                throw err
            } else {
                throw new Error("fetchLocationAreas: An unknown error occurred");
            }
        }
    }

    async fetchLocationArea(locationName: string): Promise<LocationArea> {
        // Construct the Location endpoint URL for
        // the specific location.
        const url = new URL(`${PokeAPI.baseUrl}/location-area/${locationName}`);

        try {
            // Request data from the server.
            const res = await this.#httpGet(url);

            // Return the formatted data.
            return res.json();
        } catch (err) {
            // Throw an error to be displayed
            // in the REPL.
            if (err instanceof Error) {
                throw err
            } else {
                throw new Error("fetchLocationArea: An unknown error occurred");
            }
        }
    }

    async fetchLocationAreaPokemon(locationName: string): Promise<string[]> {
        try {
            const cachedValue = this.#cache.get(locationName);

            if (cachedValue !== undefined) {
                return cachedValue.val;
            }
            // Fetch the location.
            const location = await this.fetchLocationArea(locationName);
            // Extract the pokemon_encounters objects
            // from the GET response.
            const encounterPokemon = location.pokemon_encounters.map((encounter) => encounter.pokemon);
            // Iterate through each encounter and add all
            // pokemon names to a Set (for deduplication).
            const pokemonSet: Set<string> = new Set();
            for (const encPokemon of encounterPokemon) {
                pokemonSet.add(encPokemon.name);
            }
            // Create a sorted array of the pokemon names.
            const retVal = [...pokemonSet].sort();

            // Cache the sorted array in case the user
            // makes a duplicate request.
            this.#cache.add(locationName, retVal);

            return retVal;
        } catch (err) {
            // Throw an error to be displayed
            // in the REPL.
            if (err instanceof Error) {
                throw err
            } else {
                throw new Error("fetchLocationAreaPokemon: An unknown error occurred");
            }
        }
    }

    async fetchPokemon(name: string): Promise<Pokemon> {
        // Construct the Pokemon endpoint URL for
        // the specific pokemon.
        const url = new URL(`${PokeAPI.baseUrl}/pokemon/${name}`);

        try {
            // Request data from the server.
            const res = await this.#httpGet(url);

            // Return the formatted data.
            return res.json();
        } catch (err) {
            // Throw an error to be displayed
            // in the REPL.
            if (err instanceof Error) {
                throw err
            } else {
                throw new Error("fetchPokemon: An unknown error occurred");
            }
        }
    }

    async #httpGet(url: URL): Promise<Response> {
        return await fetch(url, {
                method: "GET",
                mode: "cors",
            });
    }
}