/*
Create a function `isPalindrome` that:
  1. Takes an integer `num`.
  2. Returns `true` if `num` is a palindrome integer, otherwise — `false`.

An integer is a palindrome when it reads the same backward as forward.
*/

function isPalindrome(number) {
  const strInput = number.toString();
  const reversedStr = strInput.split('').reverse().join('');

  return strInput === reversedStr;
}

console.log(isPalindrome(44)); // true
console.log(isPalindrome(676)); // true
console.log(isPalindrome(12)); // false
// 12 backwards is 21, so it's not a palindrome
console.log(isPalindrome(-141)); // false 
// -141 backwards is 141-, so it's not a palindrome
