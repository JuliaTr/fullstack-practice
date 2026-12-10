/*
Create a function `divideList` that:

1. Takes an array of strings `list`.
2. Returns the `list` divided in two non-empty parts, in all possible ways.

Notes:
  - `list` contains at least two non-empty strings.
  - Each part resulting from the division should be a string, with each element separated by a space.
  - Elements of a part must be ordered identically as in the original array.
*/

function divideList(list) {
  const result = [];

  for (let idx = 0; idx < list.length - 1; idx++) {
    const left = list.slice(0, idx + 1).join(' ');
    const right = list.slice(idx + 1).join(' ');

    result.push([left, right]);
  }

  return result;
}

// console.log(divideList(['milk', 'butter']));
// // [['milk', 'butter']]

console.log(divideList(['car', 'train', 'airplane'])); 
// [['car', 'train airplane'], ['car train', 'airplane']]

// console.log(divideList(['onion', 'garlic', 'tomato', 'corn'])); 
// // [['onion', 'garlic tomato corn'], ['onion garlic', 'tomato corn'], ['onion garlic tomato', 'corn']]
