import { Move, PokeapiResponse } from './interfaces/pokeapi-response.interface';
import { PokeApiAdapter, PokeApiFetchAdapter, HttpAdapter } from './api/pokeApi.adapter';

export class Pokemon {



    get imageUrl(): string {
        return `https://pokemon.com/${this.id}.jpg`;
    }

    constructor(
        public readonly id: number,
        public name: string,
        public http: HttpAdapter,

        // Todo: inyectar dependencias

    ) { }

    scream() {
        console.log(`${this.name.toUpperCase()}!!!`);
    }

    speak() {
        console.log(`${this.name}, ${this.name}`);
    }

    async getMoves(): Promise<Move[]> {
        const data = await this.http.get<PokeapiResponse>('https://pokeapi.co/api/v2/pokemon/10');
        console.log(data.moves);
        return data.moves;

    }

}

const pokeApi = new PokeApiAdapter;
const pokeFetch = new PokeApiFetchAdapter;

export const chikorita = new Pokemon(4, 'Chikorita', pokeApi);
export const Charmander = new Pokemon(2, 'Charmander', pokeFetch);

Charmander.getMoves();