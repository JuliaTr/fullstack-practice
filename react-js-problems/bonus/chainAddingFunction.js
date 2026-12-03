/*
Create a function `add` that will add numbers together when called in succession.

We also want to be able to continue to add numbers to our chain.

A single call should return the number passed in.

We should be able to store the returned values and reuse them.

We can assume any number being passed in will be valid whole number.

https://javascript.info/object-toprimitive
*/

function add(value) {
  let sum = value;

  const calculatedSum = (number) => {
    if (number === undefined) {
      return sum;
    }

    sum += number;

    return calculatedSum;
  };

  calculatedSum.valueOf = () => {
    return sum;
  }

  // []

  return calculatedSum;
}

console.log(add(1)(2) + 1); // 3
// console.log(add(1)(2)(3)); // 6
// console.log(add(1)(2)(3)(4)); // 10
// console.log(add(1)(2)(3)(4)(5)); // 15
console.log(add(1) + 1); // 1

const addTwo = add(2);
console.log(addTwo(3)); // 5
