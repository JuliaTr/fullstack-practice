/*
1. Write a function `isIsomorphic` that accepts two strings `str1` and `str2` with the same length.
2. Determine if they are `isomorphic` (two strings `str1` and `str2` are isomorphic if the characters in `str1` can be replaced to get `str2`).
3. All occurrences of a character must be replaced with another character while preserving the order of characters.
4. No two characters may map to the same character, but a character may map to itself.
*/

function calculateOccurrences(str) {
  const occurrences = {};

  for (const char of str) {
    occurrences[char] = (occurrences[char] + 1) || 1;
  }

  return occurrences;
}

function isIsomorphic(str1, str2) {
  // Calculate occurrences
  const occurrences1 = calculateOccurrences(str1);
  const occurrences2 = calculateOccurrences(str2);

  const values1 = Object.values(occurrences1);

  const hasDuplicates = values1.some((el) => el > 1);

  return -1;
}

// console.log(isIsomorphic('', '')); // true
console.log(isIsomorphic('egg', 'add')); 
// true

// console.log(isIsomorphic('foo', 'bar')); 
// // false
