import vaca from 'prompt-sync';

const pollito = vaca();

//1. El terreno rectangular
let Base= parseFloat(vaca("Ingrese la Base: "));
let Altura = parseFloat(vaca("Ingrese la Altura: "));
 
let Area = Base*Altura;
let perimetro = (Base*2)+(Altura*2);
console.log(`El Area es: ${Area} y la altura es: ${perimetro}`);
