/*
Create a function `calcString` that:

1. Takes a string `calculation` with at least one integer.
2. Adds and subtracts the integer(s) of `calculation`, e.g.: `1plus2minus3` stands for `1 + 2 - 3`, which equals `0`.
3. Returns the result, also in the form of a string.
*/

/**
 * @param {string} calculation
 *
 * @returns {string}
 */

function breakdownString(calculation) {
  let numberStr = '';
  let operation = '';
  const arr = []

  for (let i = 0; i < calculation.length; i++) {
    const char = calculation[i];

    if (char.match(/[a-z]/)) {
      operation += char;
    }

    if (char.match(/[^a-z]/)) {
      numberStr += char;
    }

    if (calculation[i + 1] === undefined
        || (
          calculation[i + 1].match(/[a-z]/) 
          && numberStr.length !== 0
        )
      ) {
      arr.push(Number(numberStr));
      numberStr = '';
    }

    if (calculation[i + 1] === undefined) {
      break;
    }

    if (calculation[i + 1].match(/[^a-z]/) 
        && operation.length !== 0
      ) {
      arr.push(operation);
      operation = '';
    }
  }

  return arr;
}

function calcString(calculation) {
  const arr = breakdownString(calculation);

  let result = 0;

  for (let i = 0; i < arr.length; i++) {
    // const currentEl = arr[i];

    if (i === 0) {
      result += arr[i];
    }

    if (arr[i] === 'plus') {
      result += arr[i + 1];
    } else if (arr[i] === 'minus') {
      result -= arr[i + 1];
    }
  }

  return result;
}

console.log(calcString('1plus2plus3plus4')); // '10' 
// 1 + 2 + 3 + 4 = 10

console.log(calcString('8minus5')); // '3' 
// 8 - 5 = 3

console.log(calcString('12plus8minus13')); // '7' 
// 12 + 8 - 13 = 7



// // Experiments
// console.log(Number('-7')) // -7

