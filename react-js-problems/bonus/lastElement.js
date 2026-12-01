/*
Create a function `getLast` that:

1. Takes a `list`, which can be an array, a string, or a list of arguments.
2. Returns the last element of the given argument(s):
  - If `list` is an **array** — returns the **last element**.
  - If `list` is a **string** — returns the **last character**.
  - If list is a **list of arguments** — returns the **last argument**.
*/

/**
 * @param {number[] | string | ...number} list
 *
 * @returns {[] | string | number}
 */
function getLast(...list) {
  const flattenList = list.flat();

  if (flattenList.length === 0) {
    return flattenList;
  }

  const firstElement = flattenList[0];

  if (firstElement === '') {
    return firstElement;
  }

  if (typeof firstElement === 'string') {
    return firstElement[firstElement.length - 1];
  }

  return flattenList[flattenList.length - 1];
}

console.log(getLast([3, 5, 7, 9, 11])); 
// 11
// last element of the array

console.log(getLast('abcdefg')); 
// 'g' 
// last character of the string

console.log(getLast(2, 'f', 10, -23, 7));
// 7
// last argument of the list

console.log(getLast([])); // []
console.log(getLast('')); // ''
