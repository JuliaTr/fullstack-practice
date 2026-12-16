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



(async function() {
  const common = require('./someFolder/common.js');
  const es = await import('./someFolder/es.mjs');

  console.log(require.cache[require.resolve('./someFolder/common.js')]);
  // output: same module
})()

/* `require.resolve` helps us built the full path to our module

Error - if we try to resolve module, which doesn't exist 
`require.cache[require.resolve('./someFolder/123.js')]`
*/