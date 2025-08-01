export type Pokemon = {
    id: string;
    name: string;
    base_experience: number;
    height: number,
    weight: number,
    stats: PokemonStat[],
    types: PokemonType[],
};

export type PokemonType = {
    slot: number;
    type: {
        name: string;
        url: string;
    };
};

export type PokemonStat = {
    base_stat: number;
    effort: number;
    stat: {
        name: string;
        url: string;
    };
};