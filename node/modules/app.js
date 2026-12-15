//////////////////// PRACTICE //////////////////
// // Custom modules
// import { add, subtract } from './actions.js';

// Internal (Node.js built-in) module
// import os from 'os';
// import path from 'path';

// // External modules
// import _ from 'lodash';  // library

// console.log(
//   add(5, 3),      // 8
//   subtract(5, 3)  // 2
// );

// console.log(os.version());
// console.log(path.resolve('./package.json'));
// console.log([1] === [1]); // false

// // needs "type": "module" in package.json file for for modern ES Module syntax
// console.log(
//   // `isEqual` is from `lodash` module
//   _.isEqual([1], [1]), // true
// );


// Module level variables
// works WITHOUT "type": "module" in package.json 
console.log(__filename); // works
// full path to my file

console.log(__dirname); // works
// full path to directory where my file is located

// These commands can be applied in `common.js` file. Cannot be used in `actions.js`. `__filename` and `__dirname` are variables only `ComonJS` module level.
 