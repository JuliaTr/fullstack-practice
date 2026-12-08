/*
Create function `getNextSmaller` which accepts a positive integer `num` and returns a smaller, but also positive integer made of **the same digits**. 

If such a number doesn't exist, or if creating it would require putting 0 before other digits, the function should return -1.
*/

// Solution
// with generation all permutations
function getPermutations(numbers) {
  let result = [[]];

  // Each digit from numbers
  for (const num of numbers) {
    // console.log('Loop level 1 ~~~~~~~~~~~')
    // console.log('num:', num)

    // Permutations from current digit
    const temp = [];

    // Go over each permutation in result
    for (const arr of result) {
      // console.log('Loop level 2 +++++++')
      // console.log('arr:', arr)
      // console.log('result:', result)

      // Insert new digit at every position
      for (let i = 0; i <= arr.length; i++) {
        // console.log('Loop level 3 -------')
        // console.log('temp:', temp)

        const newArr = [...arr];

        // console.log('newArr:', newArr)

        // (startIndex, deleteCount, itemToInsert)
        newArr.splice(i, 0, num);
        temp.push(newArr);
      }
    }

    // Permutations from previous iteration
    result = temp;
  }

  return result;
}

/*
[ '4', '8', '2' ]
Loop level 1 ~~~~~~~~~~~
num: 4
Loop level 2 +++++++
arr: []
result: [ [] ]
Loop level 3 -------
temp: []
newArr: []
Loop level 1 ~~~~~~~~~~~
num: 8
Loop level 2 +++++++
arr: [ '4' ]
result: [ [ '4' ] ]
Loop level 3 -------
temp: []
newArr: [ '4' ]
Loop level 3 -------
temp: [ [ '8', '4' ] ]
newArr: [ '4' ]
Loop level 1 ~~~~~~~~~~~
num: 2
Loop level 2 +++++++
arr: [ '8', '4' ]
result: [ [ '8', '4' ], [ '4', '8' ] ]
Loop level 3 -------
temp: []
newArr: [ '8', '4' ]
Loop level 3 -------
temp: [ [ '2', '8', '4' ] ]
newArr: [ '8', '4' ]
Loop level 3 -------
temp: [ [ '2', '8', '4' ], [ '8', '2', '4' ] ]
newArr: [ '8', '4' ]
Loop level 2 +++++++
arr: [ '4', '8' ]
result: [ [ '8', '4' ], [ '4', '8' ] ]
Loop level 3 -------
temp: [ [ '2', '8', '4' ], [ '8', '2', '4' ], [ '8', '4', '2' ] ]
newArr: [ '4', '8' ]
Loop level 3 -------
temp: [
  [ '2', '8', '4' ],
  [ '8', '2', '4' ],
  [ '8', '4', '2' ],
  [ '2', '4', '8' ]
]
newArr: [ '4', '8' ]
Loop level 3 -------
temp: [
  [ '2', '8', '4' ],
  [ '8', '2', '4' ],
  [ '8', '4', '2' ],
  [ '2', '4', '8' ],
  [ '4', '2', '8' ]
]
newArr: [ '4', '8' ]
[
  [ '2', '8', '4' ],
  [ '8', '2', '4' ],
  [ '8', '4', '2' ],
  [ '2', '4', '8' ],
  [ '4', '2', '8' ],
  [ '4', '8', '2' ]
]
*/

function getNextSmaller(num) {
  const numbers = num.toString().split('');

  if (numbers.length < 2) {
    return -1;
  }

  const permutations = getPermutations(numbers);

  const numbersArr = permutations.map((subarr) => {
    return subarr[0] === '0' ? 0 : Number(subarr.join(''));
  });

  numbersArr.sort((a, b) => a - b);

  const numIndex = numbersArr.indexOf(num);
  const nextSmallerNum = numbersArr.at(numIndex - 1);

  if (nextSmallerNum === 0) {
    return -1;
  }

  return numIndex ? nextSmallerNum : -1;
}

console.log(getNextSmaller(31)); // 13
console.log(getNextSmaller(482)); // 428
console.log(getNextSmaller(706)); // 670
console.log(getNextSmaller(8)); // -1
console.log(getNextSmaller(55)); // -1
console.log(getNextSmaller(369)); // -1
console.log(getNextSmaller(2048)); // -1 
// // `0` can't be the first digit of an integer, so the number `0842` is invalid




// Experiments:
// const difference = {};

  // for (const number of numbersArr) {
  //   difference[number] = num - number;
  // }

  // console.log(numIndex)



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