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

function getDuplicates(occurrences) {
  const arr = Object.entries(occurrences);
  
  return arr.filter((subarr) => subarr[1] > 1);
}

function isIsomorphic(str1, str2) {
  if (str1.length < 2) {
    return true;
  }

  // Calculate occurrences
  const occurrences1 = calculateOccurrences(str1);
  const occurrences2 = calculateOccurrences(str2);

  // Check if strings have duplicates
  const duplicates1 = getDuplicates(occurrences1);
  const duplicates2 = getDuplicates(occurrences2);

  if (duplicates1.length === 0 && duplicates2.length === 0) {
    return true;
  }

  if ((duplicates1.length === 0 && duplicates2) 
      || (duplicates1 && duplicates2.length === 0)
  ) {
    return false;
  }

  // Find indexes of duplicates
  const duplicateChar1 = duplicates1[0][0];
  const indexes1 = [];

  for (const char of str1) {
    if (char === duplicateChar1) {
      const index = str1.indexOf(char);

      indexes1.push(index);
    }
  }

  return duplicatesChar1;
}

// console.log(isIsomorphic('', '')); // true
console.log(isIsomorphic('egg', 'add')); 
// true

// console.log(isIsomorphic('foo', 'bar')); 
// // false
