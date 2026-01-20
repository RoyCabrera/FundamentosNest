import axios from 'axios';
import  { Move ,PokeapiResponse } from './interfaces/pokeapi-response.interface';

export class Pokemon {

    public readonly id:number;
    public name:string;
    //public imageUrl:string;

    get imageUrl():string {
        return `https://pokemon.com/${this.id}.jpg`;
    }

    constructor(id:number,name:string){

        this.id=id;
        this.name=name;
       //this.imageUrl=imageUrl;
        console.log("llamando al constructor");
        
    }
    
    public async getMoves():Promise<Move[]>{
        
        const {data} = await axios.get<PokeapiResponse>('https://pokeapi.co/api/v2/pokemon/4');
        console.log(data.moves);
        return data.moves;
        
    }
    
    public scream(){
        console.log(this.name.toUpperCase());
        
    }
    // constructor(
    //     public readonly id:number,
    //     public name:string,
    //     public imageUrl?:string

    // ){}

}


export const pikaachu = new Pokemon(7,'pikachu');
console.log(pikaachu.imageUrl)
pikaachu.getMoves()
pikaachu.scream()
