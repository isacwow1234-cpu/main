/**
 * Calcula el promedio de una lista de números.
 *
 * @param {number[]} numbers - Un array de números.
 * @returns {number} El promedio de los números en el array.
 */
function calculateAverage(numbers) {
  // Bug: La división por la suma de los números puede causar un error
  // si el array está vacío o si los números son nulos.
  if (numbers.length === 0) {
    return 0;
  }

  let sum = 0;
  // Bug: Este bucle no itera correctamente, debería usar '<' en lugar de '<='
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }

  return sum / numbers.length;
}

// Ejemplo de cómo usar la función (antes de que Jules la corrija):
const data = [1, 2, 3, 4, 5];
const average = calculateAverage(data);
console.log(`El promedio incorrecto es: ${average}`); // Esto mostraría NaN o un número incorrecto.

const emptyData = [];
const emptyAverage = calculateAverage(emptyData);
console.log(`El promedio de un array vacío es: ${emptyAverage}`);
