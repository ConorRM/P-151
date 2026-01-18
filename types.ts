export interface PokemonEntry {
    name: string;
    apiId: number;
    key: string;
    isMega: boolean;
    displayId: string;
    isBase: boolean;
    isTrainer: boolean;
    isCustom?: boolean;
    cardImage?: string | null;
    _sortWeight?: number;
}

export interface BinderEntry {
    name: string;
    owned: boolean;
    value: string;
    url: string;
    fanArtUrl: string;
    dreamUrl: string;
    idealUrl: string;
    cardType: string; // "standard", "EX", "GX", etc.
}

export interface BinderMap {
    [key: string]: BinderEntry;
}

export interface CustomSlotsMap {
    [key: string]: string[];
}

export interface RawPokemonData {
    name: string;
    cardImage?: string;
    isMega?: boolean;
}

export type SortMode = 'dex' | 'value-high' | 'value-low';

export interface FilterSettings {
    showOwned: boolean;
    showNotOwned: boolean;
    showGen1Only: boolean;
    showBase151: boolean;
    show1999: boolean;
    showSlots: boolean;
    showClown: boolean;
    showDream: boolean;
    showIdeal: boolean;
    showTrainers: boolean;
    showStandard: boolean;
    showEX: boolean;
    showGX: boolean;
    showV: boolean;
    showVMAX: boolean;
    showVSTAR: boolean;
    showMEGA: boolean;
}
