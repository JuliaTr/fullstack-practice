/*
Write a function `mergeArrays` that accepts two arrays `letters` and `numbers`.

Return the combined array by taking elements from each array in turn.

Consider following:
- The arrays may be of different lengths, and each contains at least one character/digit;
- One array will be of string characters (in lower case, `a-z`) and second of integers (all positive starting at `1`).
*/

function mergeArrays(letters, numbers) {
  const result = [];
  const letterSize = letters.length;
  const numbersSize = numbers.length;

  const longestArrSize = letterSize > numbersSize
    ? letterSize
    : numbersSize;

  for (let i = 0; i < longestArrSize; i++) {
    if (letters[i]) {
      result.push(letters[i]);
    }

    if (numbers[i]) {
      result.push(numbers[i]);
    }
  }

  return result;
}

console.log(mergeArrays(['a', 'b'], [1, 2])); // ['a', 1, 'b', 2]

console.log(mergeArrays(['a', 'b', 'c'], [1])); // ['a', 1, 'b', 'c']

console.log(mergeArrays(['a'], [1, 2, 3]));
// ['a', 1, 2, 3]
