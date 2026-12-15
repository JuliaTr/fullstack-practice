// const common = require('./someFolder/common.js');
// const es = import('./someFolder/es.mjs');

// CommonJS Module level variables
// console.log(__filename);
// // `__filename` - full path to my file

// console.log(__dirname);
// // `__dirname` - full path to directory where my file is located

// // These commands can be applied in `common.js` file. 


// console.log(require);
// // `require` - is a function which has its own variables

// console.log(module);
// console.log(module.exports === exports); // true
// console.log(exports);


// CommonJS: Node.js wrappers our modules with function in which takes variables as arguments. Node.js calls the function below:
(function(__filename, __dirname, require, module, exports) {
  // example in video lecture
  const common = require('./someFolder/common.js');
  const es = import('./someFolder/es.mjs');

  console.log(__filename);
  console.log(__dirname);
  console.log(require);
  console.log(module);
  console.log(exports);
})()
