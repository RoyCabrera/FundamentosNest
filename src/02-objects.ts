export const pokemonIds = [1,20,40,60,"33"];

pokemonIds.push("hjhjh");


interface Pokemon {
    id:number,
    name:string,
    age?:number
}


export const Pokemon:Pokemon = {
    id:2,
    name:"Charmander",
    age:5
}

console.log(Pokemon);
