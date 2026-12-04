/*
Write the function `maxAndMin` that:

1. Takes a string of numbers, where:
  - Each number is separated by at least one space (there can be many spaces in a row).
  - There might be spaces at the beginning and the end of the string.
2. Returns the largest and the smallest number.
*/

/**
 * @param {string} numbersString
 *
 * @returns {string}
 */
function maxAndMin(numbersString) {
  const arr = numbersString.split(' ');

  const maxNum = Math.max(...arr);
  
  return `${maxNum}`;
}

console.log(maxAndMin('1 2 3 4 5')); // '5 1'
console.log(maxAndMin('1 9 3 4 -5')); // '9 -5'
console.log(maxAndMin('2')); // '2 2'
