/*
Create a function `getPair` that:
1. Accepts an integer array `numbers` and an integer `sum`.
2. Returns an array of two integers from `numbers` that add up to `sum`.

   - Return the first two integers in order of their appearance in the array.
  - If no such pair is found, return undefined.

Numbers can contain negative integers and duplicates.


My notes:
[10, 3, 4, 2, 3, 9],    6
        ^
  [10, 3, 4, 2, 3, 9]
             ^
*/

function generateValidPairs(numbers, sum) {
  const validPairs = {};

  for (let idx1 = 0; idx1 < numbers.length; idx1++) {
    for (let idx2 = idx1 + 1; idx2 < numbers.length; idx2++) {
      const total = numbers[idx1] + numbers[idx2];

      if (total === sum) {
        validPairs[idx2] = [numbers[idx1], numbers[idx2]];
      }
    }
  }

  return validPairs
}

function getPair(numbers, sum) {
  // Get valid pairs which total is equal to `sum`
  const validPairs = generateValidPairs(numbers, sum);

  // Get pairs which second number index appears first in `numbers`
  const keys = Object.keys(validPairs).map((el) => Number(el));
  const minIdx = Math.min(...keys);



  return minIdx;

  // const secondNumberIndexes = {};

  // for (const subarr of validPairs) {
  //   const secondNumberIdx = numbers subarr[1]
  // }


  return validPairs;

  // return validPairs.sort((a, b) => a[1] - b[1]);
}

// console.log(getPair([11, 3, 7, 5], 10));
// // [3, 7]

// console.log(getPair([10, 3, 4, 2, 3, 9], 6)); // [4, 2] 
// // [3, 3] also adds up to 6, but [4, 2] appeared earlier in 'nums', so that's the correct answer

// console.log(getPair([0, 0, -2, 3], 4));
// // undefined
// // no pair was found

// console.log(getPair([-2, -16, -9, -3, -5, -4, -11, -1, -3], -6));
// // [-2, -4]

console.log(getPair([10, 15, 2, 1, -4, 4, 12, -7, -23], 8));
// [-4, 12]

// console.log(getPair([1, 2, 5, 7, 2, 11], 4));
// // [2, 2]

// console.log(getPair([3, 12, 2, 6, 5, 8, 4, 10], 7));
// // [2, 5]
