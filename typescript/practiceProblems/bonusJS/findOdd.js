/*
Write a function findOdd that accepts an array of integers nums. Numbers can be positives, negatives and zeros.

Find the integer that appears an odd number of times.

There will always be only one such integer.
*/

function countOccurrences(numbers) {
  const occurrences = {};

  for (const num of numbers) {
    occurrences[num] = (occurrences[num] || 0) + 1;
  }

  return occurrences;
}

function findOdd(numbers) {
  const occurrences = countOccurrences(numbers);

  for (const entries of Object.entries(occurrences)) {
    const isOdd = entries[1] % 2 !== 0;
  
    if (isOdd) {
      return Number(entries[0]);
    }
  }
}

console.log(findOdd([1])); // 1
console.log(findOdd([2, 2, 2, 2, 10]));
// 10 
// number 10 appears 1 time

console.log(findOdd([-20, 2, 2, 3, 3, 5, 5, 4, -20, 4, 5])); // 5 
// number 5 appears 3 times
