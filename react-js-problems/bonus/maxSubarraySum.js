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

function getMaxSum(nums) {
  if (nums.length === 0) {
    return 0;
  }

  let left = 0;
  let right = 0;
  let currentSum = nums[right];
  let maxSum = currentSum;

  while (right + 1 < nums.length) {
    maxSum += nums[right];
    
    if (currentSum > maxSum) {
      maxSum = currentSum;
    } else {
      currentSum -= nums[left];
      left++;
    }

    right++;
  }

  return maxSum > 0 ? maxSum : 0;
}

console.log(getMaxSum([-25, 12, -32, 0, 15, 50, -14])); // 65 
// 15 + 50

console.log(getMaxSum([1, 2, 3, 4, 5])); // 15 /
// 1 + 2 + 3 + 4 + 5

console.log(getMaxSum([-6, -7, -8])); 
// 0 
// all numbers are negative
