/*
Create a function `add` that will add numbers together when called in succession.

We also want to be able to continue to add numbers to our chain.

A single call should return the number passed in.

We should be able to store the returned values and reuse them.

We can assume any number being passed in will be valid whole number.

https://javascript.info/object-toprimitive
*/

// // Refactored
// function add(value) {
//   let sum = value;

//   const calculatedSum = (number) => {
//     sum += number;
//     return calculatedSum;
//   };

//   // Convert object into primitive value
//   calculatedSum[Symbol.toPrimitive] = () => sum;

//   return calculatedSum;
// }

// console.log(add(1)(2) + 1); // 4
// console.log(+add(1)(2)(3)); // 6
// console.log(+add(1)(2)(3)(4)); // 10
// console.log(+add(1)(2)(3)(4)(5)); // 15
// console.log(+add(1)); // 1

// const addTwo = add(2);
// console.log(+addTwo(3)); // 5




// // Solution
// function add(value) {
//   let sum = value;

//   const calculatedSum = (number) => {
//     // if call will be `()`
//     if (number === undefined) {
//       return sum;
//     }

//     sum += number;

//     return calculatedSum;
//   };

//   // Redundant here, because JS call `Symbol.toPrimitive` first, then falls back to ordinary primitive conversion? which uses `valueOf()`, `toString()` dpending on conversion hint
//   // calculatedSum.valueOf = () => {
//   //   return sum;
//   // };

//   // Convert object into primitive value
//   calculatedSum[Symbol.toPrimitive] = (hint) => {
//     if (hint === 'number') {
//       return sum;
//     }

//     return sum;
//   };

//   return calculatedSum;
// }

// console.log(add(1)(2) + 1); // 4
// console.log(+add(1)(2)(3)); // 6
// console.log(+add(1)(2)(3)(4)); // 10
// console.log(+add(1)(2)(3)(4)(5)); // 15
// console.log(+add(1)); // 1

// const addTwo = add(2);
// console.log(+addTwo(3)); // 5




// Experiments
function add(value) {
  let sum = value;

  const calculatedSum = (number) => {
    sum += number;
    return calculatedSum;
  };

  // Convert object into primitive value
  calculatedSum[Symbol.toPrimitive] = (hint) => {
    console.log("Hint:", hint);
    return sum;
  };

  return calculatedSum;
}

add(1)(2) + 1; // Hint: default
+add(1)(2)(3); // Hint: number

/*
+obj        - "number"
Number(obj) - "number"
obj * 2     - "number"
obj + 2     - "number"

String(obj) - "string"
`${obj}`    - "string"
*/
