/*
ES Modules (examples):
import os from 'os'
export default foo
export { foo }
import.meta.url

Node.js recognizes ES modules in 3 ways:
1. Using `"type": "module"` in `package.json` (recommended!)
2. Using `.mjs` extension (even without `"type": "module"`)
3. Automatic syntax detection (Node.js 22.7+) in `.js` files (even without `"type": "module"`)

File configurations (ES Modules):
- `.mjs`
- `.js` + `"type": "module"`
- `.js` + no `"type"`

In `package.json`:
{
  "type": "module"
}

! Always use `"type": "module"` for ES modules to avoid ambiguity and make project's module system predictable.



CommonJS Modules (examples):
const os = require('os')
module.exports = foo
exports.foo = foo
__filename / __dirname (different purpose)

! Always use `"type": "commonjs"` for CommonJS modules to avoid ambiguity and make project's module system predictable.
*/


//////////////////// PRACTICE //////////////////
// // Custom modules (ES module)
// import { add, subtract } from './actions.js';

// Internal (Node.js built-in) module (ES module)
// import os from 'os';
// import path from 'path';

// // External modules (ES module)
// import _ from 'lodash';  // library

// console.log(
//   add(5, 3),      // 8
//   subtract(5, 3)  // 2
// );

// console.log(os.version());
// console.log(path.resolve('./package.json'));
// console.log([1] === [1]); // false

// // needs "type": "module" in `package.json` file for modern ES Module syntax
// console.log(
//   // `isEqual` is from `lodash` module
//   _.isEqual([1], [1]), // true
// );


// ComonJS Module level variables
// works WITHOUT `"type": "module"` in package.json

// These variables only `ComonJS` module level. Cannot be used in `actions.js`.

// console.log(__filename);
// // `__filename` - full path to my file

// console.log(__dirname);
// // `__dirname` - full path to directory where my file is located

// // These commands can be applied in `common.js` file. 


// console.log(require);
// // `require` - is a function which has its own variables

// works ONLY WITH `"type": "commonjs"` in package.json. Node 22+ version automatically trigger ES module detection, because of `"lodash": "^4.18.1"` in package.json and ES module syntax above in file.
console.log(module);
console.log(module.exports === exports); // true
console.log(exports);


// CommonJS: Node.js wrappers our modules with function in which takes variables as arguments
(function(__filename, __dirname, require, module, exports) {
  // example in video lecture
  const common = require('.somefolder/common.js');
  const es = import('./someFolder/es.mjs');

  console.log(__filename);
  console.log(__dirname);
  console.log(require);
  console.log(module);
  console.log(exports);
})()

/*
`common.js` file may contain:
module.exports = {
  x: 1,
  type: 'CommonJS'
}


*/