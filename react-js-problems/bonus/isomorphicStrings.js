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

function hasDuplicates(occurrences) {
  const values = Object.values(occurrences)

  return values.some((el) => el > 1);
}

function isIsomorphic(str1, str2) {
  if (str1.length < 2) {
    return true;
  }

  // Calculate occurrences
  const occurrences1 = calculateOccurrences(str1);
  const occurrences2 = calculateOccurrences(str2);

  // Check if strings have duplicates
  const hasDuplicates1 = hasDuplicates(occurrences1);
  const hasDuplicates2 = hasDuplicates(occurrences2);

  if (!hasDuplicates1 && !hasDuplicates2) {
    return true;
  }

  if ((!hasDuplicates1 && hasDuplicates2) 
      || (hasDuplicates1 && !hasDuplicates2)
  ) {
    return false;
  }

  // Find indexes of duplicates
  const arr1 = Object.entries(occurrences1);
  const arr2 = Object.entries(occurrences2);

  const duplicates1 = arr1.filter((subarr) => subarr[1] > 1);
  const duplicatesChar1 = duplicates1[0][0];
  const indexes1 = [];

  // for () {

  // }

  return duplicatesChar1;
}

// console.log(isIsomorphic('', '')); // true
console.log(isIsomorphic('egg', 'add')); 
// true

// console.log(isIsomorphic('foo', 'bar')); 
// // false
