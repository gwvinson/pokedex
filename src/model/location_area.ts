export type ShallowLocationArea = {
    name: string;
    url: string;
}

// Location areas are sections of areas, such 
// as floors in a building or cave. Each area 
// has its own set of possible Pokémon encounters.
export type LocationArea = {
    id: number;
    name: string;
    game_index: number;
    encounter_method_rates: [{
        encounter_method: {
            name: string;
            url: string;
        };
        version_details: [{
            rate: number;
            version: {
                name: string;
                url: string;
            };
        }];
    }];
    location: {
        name: string;
        url: string;
    };
    names: [{
        name: string;
        language: {
            name: string;
            url: string;
        };
    }];
    pokemon_encounters: [{
        pokemon: {
            name: string;
            url: string;
        };
        version_details: [{
            version: {
                name: string;
                url: string;
            };
            max_chance: number;
            encounter_details: [{
                min_level: number;
                max_level: number;
                chance: number;
                method: {
                    name: string;
                    url: string;
                };
            }];
        }];
    }];
}