/*
Create a function `removeOddOccurences` that:

1. Takes an array of numbers `nums`
2. Removes all numbers that repeat an odd number of times.

For example:
nums = [1, 2, 3, 1, 3, 3]

`1` appears twice
`2` appears once
`3` appears three times
Hence, `2` and `3` are removed from the list, leaving out just `[1, 1]`.
*/

function countOccurrences(nums) {
  const occurrences = {};

  for (const num of nums) {
    if (occurrences[num]) {
      occurrences[num] += 1;
    } else {
      occurrences[num] = 1;
    }
  }

  return occurrences;
}

function removeOddOccurences(nums) {
  const occurrences = countOccurrences(nums);

  // for (const entries )

  return occurrences;
}

console.log(removeOddOccurences([1, 1, 2, 2, 3, 3, 3, 4])) // [1, 1, 2, 2]
// console.log(removeOddOccurences([26, 24, 24, 26])); // [26, 24, 24, 26]
// console.log(removeOddOccurences([1, 2, 3])); // []
// console.log(removeOddOccurences([1])); // []
