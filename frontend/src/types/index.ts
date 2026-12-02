export interface Layer {
    id: string;
    name: string;
    type: string;
    visible: boolean;
    locked: boolean;
    thumbnail?: string;
}

export interface Preset {
    name: string;
    width: number;
    height: number;
}

export interface Template {
    name: string;
    objects: any[];
}

export interface Profile {
    id: string;
    name: string;
    colors: string[];
}
