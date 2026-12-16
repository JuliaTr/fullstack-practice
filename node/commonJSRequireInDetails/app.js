/*
`require`:
- `resolve`function - returns the full path to necessary module
- `main` - points to reference of main module, with which we started the whole application
- `cache` - points to all read modules
  - can manipulate, add modules
*/

// const common = require('./someFolder/common.js');
// const es = import('./someFolder/es.mjs');

// console.log(require);

// // // Check if we're now in our main module
// // console.log(require.main === module); 
// // // true
// // // `main` in `require` points to this `app.js`


// // cache hasn't changed
// (async function() {
//   const common = require('./someFolder/common.js');
//   const es = await import('./someFolder/es.mjs');

//   console.log(require);
// })()



// // cache hasn't changed
// (async function() {
//   const common = await import('./someFolder/common.js');
//   const es = await import('./someFolder/es.mjs');

//   console.log(require);
// })()



// // cache hasn't changed (due to Node.js versions)
// (async function() {
//   // `import()` is asynchronous. Returns a Promise immediately. We don't wait for this Promise to resolve
//   const common = import('./someFolder/common.js');

//   // Waits for the ES module to finish loading
//   const es = await import('./someFolder/es.mjs');

//   console.log(require.cache);
//   // require.cache[/*insert path */]);
// })()

// // Only modules which are fully downloaded get to cache



// (async function() {
//   const common = require('./someFolder/common.js');
//   const es = await import('./someFolder/es.mjs');

//   console.log(require.cache[require.resolve('./someFolder/common.js')]);
//   // output: same module
// })()

// /* `require.resolve` helps us built the full path to our module

// Error - if we try to resolve module, which doesn't exist 
// `require.cache[require.resolve('./someFolder/123.js')]`
// */


// // More about CACHE:
// // Read cache:
// const common = require('./someFolder/common.js');

// const common2 = require('./someFolder/common.js');

// console.log(common === common2);
// // console.log('common:', common)
// // console.log('common2:', common2)

// /*
// Output:
// 123   (from `common.js` file)
// true
// // common: {}
// // common2: {}
// */

// /* Our caching works. At the beginning, `require` save module `common` in cache. Then, `require` returned the same `common` module from its cache.
// That's why `common` and `common2` point to the same object.

// Cache creates an optimization so that won't read module several times.
// */



// // Delete from cache:
// const common = require('./someFolder/common.js');

// // `common.js` module is deleted
// delete require.cache[require.resolve('./someFolder/common.js')];

// // `common.js` is initialized and read again 
// const common2 = require('./someFolder/common.js');

// // Now they are different objects
// console.log(common === common2);
// console.log('common:', common)
// console.log('common2:', common2)


// /*
// Output:
// 123   (from `common.js` file)
// 123   (from `common.js` file)
// false
// common: {}
// common2: {}
// */



// // Add to cache:
// const common = require('./someFolder/common.js');

// require.cache['os'] = 123;
// // `'os'` is a key (NOT Node.js module)

// // We recieve only what module exports
// console.log(require('os'));

// // Output: undefined



// const common = require('./someFolder/common.js');

// require.cache['os'] = { exports: 321 };
// // `'os'` is a key (NOT Node.js module)

// // We recieve only what module exports
// console.log(require('os'));

// // Output: 321



const common = require('./someFolder/common.js');

require.cache['os'] = { exports: 321 };
// `'os'` is a key (NOT Node.js module)

// Real Node.js module
console.log(require('node:os'));

// Output: 321


console.log(require);
