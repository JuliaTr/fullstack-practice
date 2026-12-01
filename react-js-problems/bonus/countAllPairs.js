/*
Write a function `countPairs` that accepts an array of integers `nums`. The numbers can be positives, negatives and zeros.

You need to count all pairs in the `nums` and return their count.

Notes:
  - return `0` if array is empty or consists of only one number;
  - if there are more pairs of a certain number, count each pair only once.



My notes:
[1, 2, 2, 20, 6, 20, 2, 6, 2]
       ^
  [1, 2, 2, 20, 6, 20, 2, 6, 2]
         ^
*/

function countPairs(numbers) {
  let count = 0;

  if (numbers.length < 2) {
    return count;
  }

  let idx1 = 0;
  const countedIndexes = [];

  while (idx1 < numbers.length) {
    if (countedIndexes.includes(idx1)) {
      idx1++;
      continue;
    }

    for (let idx2 = idx1 + 1; idx2 < numbers.length; idx2++) {
      if (numbers[idx1] === numbers[idx2]) {
        count++;
        countedIndexes.push(idx2);
        break;
      }
    }

    idx1++;
  }

  return count;
}

console.log(countPairs([1])); // 0
console.log(countPairs([0, 0, 0, 0])); // 2
console.log(countPairs([1, 2, 2, 20, 6, 20, 2, 6, 2])); // 4
