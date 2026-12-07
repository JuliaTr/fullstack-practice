/*
Create a function `rearrangeForMax` that:

1. Takes an integer `num`.
2. Returns `num` with its digits rearranged to get the highest possible number...
3. ...or `null`, if `num` isn't a valid integer.

An integer is considered 'valid' if it is positive and has three digits.
*/

const DIGITS = 3;

function rearrangeForMax(num) {
  const numToStr = num.toString();

  if (num < 0 || numToStr.length < DIGITS || numToStr.length > DIGITS) {
    return null;
  }

  const strToArr = numToStr.split('');

  strToArr.sort((a, b) => Number(b) - Number(a));

  return Number(strToArr.join(''));
}

console.log(rearrangeForMax(123)); // 321
console.log(rearrangeForMax(444)); // 444
console.log(rearrangeForMax(26)); // null
console.log(rearrangeForMax(1692)); // null
console.log(rearrangeForMax(-285)); // null
