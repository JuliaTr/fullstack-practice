/*
Create a function `add` that will add numbers together when called in succession.

We also want to be able to continue to add numbers to our chain.

A single call should return the number passed in.

We should be able to store the returned values and reuse them.

We can assume any number being passed in will be valid whole number.

https://javascript.info/object-toprimitive
*/

// Refactored
function add(value) {
  let sum = value;

  const calculatedSum = (number) => {
    sum += number;

    // Chain function calls:
    return calculatedSum;
  };

  // Convert object into primitive value
  calculatedSum[Symbol.toPrimitive] = () => sum;

  return calculatedSum;
}

console.log(add(1)(2) + 1); // 4
console.log(+add(1)(2)(3)); // 6
console.log(+add(1)(2)(3)(4)); // 10
console.log(+add(1)(2)(3)(4)(5)); // 15
console.log(+add(1)); // 1

const addTwo = add(2);
console.log(+addTwo(3)); // 5




// Solution
function add(value) {
  let sum = value;

  const calculatedSum = (number) => {
    // if call will be `()`
    if (number === undefined) {
      return sum;
    }

    sum += number;

    // Chain function calls
    return calculatedSum;  // (1)
  };

  // Redundant here, because JS call `Symbol.toPrimitive` first, then falls back to ordinary primitive conversion? which uses `valueOf()`, `toString()` dpending on conversion hint
  // calculatedSum.valueOf = () => {
  //   return sum;
  // };

  // Convert object into primitive value
  calculatedSum[Symbol.toPrimitive] = (hint) => {
    if (hint === 'number') {
      return sum;
    }

    return sum;
  };

  return calculatedSum; // (2)
}

console.log(add(1)(2) + 1); // 4
console.log(+add(1)(2)(3)); // 6
console.log(+add(1)(2)(3)(4)); // 10
console.log(+add(1)(2)(3)(4)(5)); // 15
console.log(+add(1)); // 1

// Works as expected:
// const addTwo = add(2);
// console.log(+addTwo(3)); // 5

/*
add(1)(2)(3)(4)
1. `add(1)` returns `calcaulatedSum` function
2. `(2)` calls `calcaulatedSum(2)`, which returns `calcaulatedSum`
3. `(3)` calls the same function again
4. `(4)` calls is again

Each call updates the same `sum` because of JS closure

const calculatedSum = (number) => sum += number;

`return sum` - returns the current number, ending the chain

`return calculatedSum` - returns the functionitself, allowing another call


`return calculatedSum; // (2)` **inside** `add` function:
  - returns the function so we can call it after `add(1)`
  - without this return, `add(1)` would return `undefined`, and we could call `(2)`

`return calculatedSum; // (1)` **inside arrow function**:
  - returns function again after every subsequent call
  - without this return, the first call `calculatedSum(2)` would return `undefined`, so we couldn't call `(3)`

- The return inside `add()` starts the chain
- The return inside `calculatedSum()` continues the chain 
*/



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
