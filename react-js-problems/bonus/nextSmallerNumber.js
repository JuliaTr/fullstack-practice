/*
Create function `getNextSmaller` which accepts a positive integer `num` and returns a smaller, but also positive integer made of **the same digits**. 

If such a number doesn't exist, or if creating it would require putting 0 before other digits, the function should return -1.
*/

// Debugged refactored solution
/*
Instead of generating all permutations, use a direct approach: iterate through the digits from right to left, find the first digit that is larger than a digit to its right, swap them, and reverse the suffix to get the next smaller number. For example, for 321, the next smaller number would be 312.
*/

function findStartIndex(numbers) {
  let start = numbers.length - 2;

  while (start >= 0 && (Number(numbers[start]) <= Number(numbers[start + 1]))) {
    start--;
  }

  return start
}

function swapElements(numbers, idx1, idx2) {
  [numbers[idx1], numbers[idx2]] = [numbers[idx2], numbers[idx1]];
}

function getNextSmaller(num) {
  const numbers = num.toString().split('');

  if (numbers.length < 2) {
    // console.log('print 1')
    return -1;
  }

  // Find digit smaller than digit to the right for start
  const start = findStartIndex(numbers)

  // console.log('i:', start)
  // console.log('numbers[start]:', numbers[start])

  // Find largest digit smaller than start digit
  let largestSmallerThanStart = numbers.length - 1;

  while (numbers[largestSmallerThanStart] >= numbers[start]) {
    largestSmallerThanStart--;
  }

  // console.log(largestSmallerThanStart)
  // console.log('numbers[largestSmallerThanStart]:', numbers[largestSmallerThanStart])
  
  // Swap
  swapElements(numbers, start, largestSmallerThanStart);

  // console.log(numbers)

  // Add sort right side to left side
  let left = numbers.slice(0, start + 1);
  let right = numbers.slice(start + 1).sort((a, b) => Number(b) - Number(a));

  const smallerNum = left.concat(right).join('');
  // console.log('smallerNum:', smallerNum)
  
  if (numbers[0] === '0') {
    return -1;
  }

  if (Number(smallerNum) < num) {
    return smallerNum;
  }

  return -1;
}

console.log(getNextSmaller(31)); // 13
console.log(getNextSmaller(482)); // 428
console.log(getNextSmaller(706)); // 670
console.log(getNextSmaller(8)); // -1
console.log(getNextSmaller(55)); // -1
console.log(getNextSmaller(369)); // -1
console.log(getNextSmaller(2048)); // -1 
// `0` can't be the first digit of an integer, so the number `0842` is invalid

// `should return 513 if num = 531`
console.log(getNextSmaller(531)); // 513

// `should return 351 if num = 513`
console.log(getNextSmaller(513)); // 351

// `should return 153 if num = 315`
console.log(getNextSmaller(315)); // 153




// // Refactored
// function swapElements(newNum, idx) {
//   [newNum[idx - 1], newNum[idx]] = [newNum[idx], newNum[idx - 1]];
// }

// function getNextSmaller(num) {
//   const numbers = num.toString().split('');
//   const newNum = [...numbers];

//   for (let i = numbers.length - 1; i > 0; i--) {
//     swapElements(newNum, i);

//     const smallerNum = Number(newNum.join(''));

//     if (smallerNum < num) {
//       return smallerNum;
//     }
//   }

//   return -1;
// }
// console.log(getNextSmaller(31)); // 13
// console.log(getNextSmaller(482)); // 428
// console.log(getNextSmaller(706)); // 670
// console.log(getNextSmaller(8)); // -1
// console.log(getNextSmaller(55)); // -1
// console.log(getNextSmaller(369)); // -1
// console.log(getNextSmaller(2048)); // -1 
// // `0` can't be the first digit of an integer, so the number `0842` is invalid





// // Solution
// // with generation all permutations
// function getPermutations(numbers) {
//   let result = [[]];

//   // Each digit from numbers
//   for (const num of numbers) {
//     // console.log('Loop level 1 ~~~~~~~~~~~')
//     // console.log('num:', num)

//     // Permutations from current digit
//     const temp = [];

//     // Go over each permutation in result
//     for (const arr of result) {
//       // console.log('Loop level 2 +++++++')
//       // console.log('arr:', arr)
//       // console.log('result:', result)

//       // Insert new digit at every position
//       for (let i = 0; i <= arr.length; i++) {
//         // console.log('Loop level 3 -------')
//         // console.log('temp:', temp)

//         const newArr = [...arr];

//         // console.log('newArr:', newArr)

//         // (startIndex, deleteCount, itemToInsert)
//         newArr.splice(i, 0, num);
//         temp.push(newArr);
//       }
//     }

//     // Permutations from previous iteration
//     result = temp;
//   }

//   return result;
// }

// /*
// [ '4', '8', '2' ]
// Loop level 1 ~~~~~~~~~~~
// num: 4
// Loop level 2 +++++++
// arr: []
// result: [ [] ]
// Loop level 3 -------
// temp: []
// newArr: []
// Loop level 1 ~~~~~~~~~~~
// num: 8
// Loop level 2 +++++++
// arr: [ '4' ]
// result: [ [ '4' ] ]
// Loop level 3 -------
// temp: []
// newArr: [ '4' ]
// Loop level 3 -------
// temp: [ [ '8', '4' ] ]
// newArr: [ '4' ]
// Loop level 1 ~~~~~~~~~~~
// num: 2
// Loop level 2 +++++++
// arr: [ '8', '4' ]
// result: [ [ '8', '4' ], [ '4', '8' ] ]
// Loop level 3 -------
// temp: []
// newArr: [ '8', '4' ]
// Loop level 3 -------
// temp: [ [ '2', '8', '4' ] ]
// newArr: [ '8', '4' ]
// Loop level 3 -------
// temp: [ [ '2', '8', '4' ], [ '8', '2', '4' ] ]
// newArr: [ '8', '4' ]
// Loop level 2 +++++++
// arr: [ '4', '8' ]
// result: [ [ '8', '4' ], [ '4', '8' ] ]
// Loop level 3 -------
// temp: [ [ '2', '8', '4' ], [ '8', '2', '4' ], [ '8', '4', '2' ] ]
// newArr: [ '4', '8' ]
// Loop level 3 -------
// temp: [
//   [ '2', '8', '4' ],
//   [ '8', '2', '4' ],
//   [ '8', '4', '2' ],
//   [ '2', '4', '8' ]
// ]
// newArr: [ '4', '8' ]
// Loop level 3 -------
// temp: [
//   [ '2', '8', '4' ],
//   [ '8', '2', '4' ],
//   [ '8', '4', '2' ],
//   [ '2', '4', '8' ],
//   [ '4', '2', '8' ]
// ]
// newArr: [ '4', '8' ]
// [
//   [ '2', '8', '4' ],
//   [ '8', '2', '4' ],
//   [ '8', '4', '2' ],
//   [ '2', '4', '8' ],
//   [ '4', '2', '8' ],
//   [ '4', '8', '2' ]
// ]
// */

// function getNextSmaller(num) {
//   const numbers = num.toString().split('');

//   if (numbers.length < 2) {
//     return -1;
//   }

//   const permutations = getPermutations(numbers);

//   const numbersArr = permutations.map((subarr) => {
//     return subarr[0] === '0' ? 0 : Number(subarr.join(''));
//   });

//   numbersArr.sort((a, b) => a - b);

//   const numIndex = numbersArr.indexOf(num);
//   const nextSmallerNum = numbersArr.at(numIndex - 1);

//   if (nextSmallerNum === 0) {
//     return -1;
//   }

//   return numIndex ? nextSmallerNum : -1;
// }

// console.log(getNextSmaller(31)); // 13
// console.log(getNextSmaller(482)); // 428
// console.log(getNextSmaller(706)); // 670
// console.log(getNextSmaller(8)); // -1
// console.log(getNextSmaller(55)); // -1
// console.log(getNextSmaller(369)); // -1
// console.log(getNextSmaller(2048)); // -1 
// // // `0` can't be the first digit of an integer, so the number `0842` is invalid




// Experiments:
// const difference = {};

  // for (const number of numbersArr) {
  //   difference[number] = num - number;
  // }

  // console.log(numIndex)
