/*
Create a function `getMaxSum` that:

1. Takes an array of integers `nums`.
2. Returns the maximum sum of a contiguous subsequence in this array.
2. If `nums` is empty or contains only negative numbers, return 0.

And so, if `nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]`, the maximum sum of a contiguous subsequence is `6` `(4 + (-1) + 2 + 1)`. Any other subsequence yields a smaller result.


My notes:
[-25, 12, -32, 0, 15, 50, -14]
       ^.      ^

currentSum = [-25]
*/

function generateSubarrays(nums) {
  const subarrays = [];

  for (let idx1 = 0; idx1 < nums.length; idx1++) {
    for (let idx2 = idx1; idx2 < nums.length; idx2++) {
      const subarr = nums.slice(idx1, idx2 + 1);

      subarrays.push(subarr);
    }
  }

  return subarrays;
}

function getMaxSum(nums) {
  if (nums.length === 0) {
    return 0;
  }

  const subarrays = generateSubarrays(nums);

  const sumsOfSubarrays = subarrays.map((subarray) => {
    return subarray.reduce((total, currentNum) => total + currentNum, 0);
  });

  const maxSum = Math.max(...sumsOfSubarrays);

  return maxSum > 0 ? maxSum : 0;
}

console.log(getMaxSum([-25, 12, -32, 0, 15, 50, -14])); // 65 
// 15 + 50

console.log(getMaxSum([1, 2, 3, 4, 5])); // 15 /
// 1 + 2 + 3 + 4 + 5

console.log(getMaxSum([-6, -7, -8])); 
// 0 
// all numbers are negative
