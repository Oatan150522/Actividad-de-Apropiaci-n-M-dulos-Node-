//Ejercicio N2
import vaca from 'prompt-sync';
const pollito = vaca();

let nota1 = parseFloat(vaca("Primera nota:"));
let nota2 = parseFloat(vaca("Segunda nota:"));
let nota3 = parseFloat(vaca("Tercera nota:"));

let promedio = (nota1 + nota2 + nota3) / 3;
console.log("Tu promedio es: " + promedio.toFixed(2));