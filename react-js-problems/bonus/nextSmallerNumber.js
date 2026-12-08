/*
Create function `getNextSmaller` which accepts a positive integer `num` and returns a smaller, but also positive integer made of **the same digits**. 

If such a number doesn't exist, or if creating it would require putting 0 before other digits, the function should return -1.
*/

function getPermutations(numbers) {
  let result = [[]];

  for (let num of numbers) {
    const temp = [];

    for (let arr1 of result) {
      for (let i = 0; i <= arr1.length; i++) {
        const newArr = [...arr1];
        newArr.splice(i, 0, num);
        temp.push(newArr);
      }
    }

    result = temp;
  }

  return result;
}

function getNextSmaller(num) {
  const numbers = num.toString().split('');
  console.log(numbers)

  let result = getPermutations(numbers)

  console.log(result)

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



 // let newNum = '';

  // for (let i = str.length - 1; i > 0; i--) {
  //   // console.log('~~~~~~~~~~~~~~~~~~~~~~~~')
  //   // console.log(str[i])

  //   newNum = str.slice(0, i - 1) + str[i] + str[i - 1];

  //   // console.log(newNum)

  //   const smallerNum = Number(newNum);

  //   // console.log(smallerNum)
    
  //   if (smallerNum < num) {
  //     return smallerNum;
  //   }

  //   str = newNum;
  // }