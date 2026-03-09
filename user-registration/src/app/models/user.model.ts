export interface Country {
    id: number;
    name: string;
}

export interface State {
    id: number;
    name: string;
    countryId: number;
}

export interface User {
    id: number;
    name: string;
    gender: string;
    countryId: number;  
    stateId: number;    
    countryName: string;
    stateName: string;
    hobbies: string[];
    imagePath: string;
}