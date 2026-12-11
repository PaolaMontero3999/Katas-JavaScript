console.log('Ejercicio 42');
console.log('------------');
/*Crea una función llamada swap que reciba un array y dos parametros que sean indices del array.
La función deberá intercambiar la posición de los valores de los indices que hayamos enviado como 
parametro. Es decir, intercambiar el lugar de un elemento por otro dentro del array.
Retorna el array resultante.*/

const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

console.log(swap(fantasticFour, 0, 3));
function swap(array, indiceA, indiceB){

  let item = array[indiceB];
  array[indiceB] = array[indiceA];
  array[indiceA] = item;

  return array;
};