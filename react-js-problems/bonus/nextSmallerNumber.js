/*
Create function `getNextSmaller` which accepts a positive integer `num` and returns a smaller, but also positive integer made of **the same digits**. 

If such a number doesn't exist, or if creating it would require putting 0 before other digits, the function should return -1.
*/

function getNextSmaller(num) {
  const str = num.toString();
  let newNum = '';

  for (let i = str.length - 1; i >= 0; i--) {
    newNum = str[i - 3] + str[i] + str[i - 2];

    const smallerNum = Number(newNum);
    
    if (smallerNum < num) {
      return smallerNum;
    }
  }

  return -1;
}

// console.log(getNextSmaller(31)); // 13
console.log(getNextSmaller(482)); // 428
// console.log(getNextSmaller(706)); // 670
// console.log(getNextSmaller(8)); // -1
// console.log(getNextSmaller(55)); // -1
// console.log(getNextSmaller(369)); // -1
// console.log(getNextSmaller(2048)); // -1 
// // `0` can't be the first digit of an integer, so the number `0842` is invalid
