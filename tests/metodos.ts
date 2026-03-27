import { Persona } from './test-1.spec';

//let numeros: number[] = [1, 2, 3, 4, 5];
let frutas: string[] = ['manzana', 'banana', 'naranja'];
//console.log(numeros[2]); // Imprime el número 3
console.log(frutas.length); // Imprime la longitud del array, que es 3

let personas: [string, number] = ['Juan', 30]; //tupla con un string y un número

enum Color {
    Rojo,
    Verde,
    Azul,
}

let colorElegido: Color = Color.Verde; // colorElegido tendrá el valor 1, que corresponde a Verde
console.log(colorElegido); // Imprime 1


const persona = new Persona('Ana', 25);
persona.mostrarDetalles();

function suma(a: number, b: number): number {
    return a+b;
}

const resultado = suma(5,4);
console.log("resultado suma: ", resultado); // Imprime 9

//funciones flecha
const multiplicacion = (a: number, b: number): number => {
    return a * b;
}
console.log("resultado multiplicacion: ",multiplicacion(5,4)); // Imprime 20

const esPar = (num: number): boolean => num % 2 == 0;
console.log("es 4 par? ", esPar(4)); // Imprime true

const numeros: number[] = [1, 2, 3, 4, 5];
const alCuadrado: number[] = numeros.map(num => num * num);

console.log("números al cuadrado: ", alCuadrado); // Imprime [1, 4, 9, 16, 25]


