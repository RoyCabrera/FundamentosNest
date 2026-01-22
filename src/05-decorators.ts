class NewPokemon {
    constructor(
        public readonly id: number,
        public name: string,
    ) { }

    scream() {
        console.log(`NO QUIERO!!!`);
    }
    speak() {
        console.log(`NO QUIERO HABLAR`);
    }
}



const MyDecorator = () => {
    return (_target: Function) => {
        return NewPokemon;
    }
}


@MyDecorator()
export class Pokemon {
    constructor(
        public readonly id: number,
        public name: string,
    ) { }

    scream() {
        console.log(`${this.name.toUpperCase()}!!!`);
    }
    speak() {
        console.log(`${this.name}, ${this.name}`);
    }
}

export const snivy = new Pokemon(1, 'Snivy');
snivy.scream();
snivy.speak()
