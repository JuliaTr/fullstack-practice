/*
Create a function `findAllAnagrams` that accepts two non-empty strings `string` and chars.

The function should find all anagrams of the characters from `chars` in `string` and return an array of their start indices in `string`.

Note: `string` and `chars` contain only lowercase Latin letters.
*/

function sortLetters(str) {
  return str.split('').sort().join('');
}

function findAllAnagrams(string, chars) {
  const indexes = [];
  const stopIdx = string.length - chars.length;
  const sortedChars = sortLetters(chars);

  for (let idx1 = 0; idx1 <= stopIdx; idx1++) {
    let idx2 = idx1 + chars.length;
    const substr = string.slice(idx1, idx2);
    const sortedSubstr = sortLetters(substr);
    console.log(sortedSubstr)

    if (sortedChars === sortedSubstr) {
      indexes.push(idx1);
    } 
  }

  return indexes;
}

console.log(findAllAnagrams('cbaebabacd', 'abc')); // [0, 6]
// The substring with start index = 0 is 'cba', which is an anagram of 'abc'.
// The substring with start index = 6 is 'bac', which is an anagram of 'abc'.

console.log(findAllAnagrams('abab', 'ab')); // [0, 1, 2]
// The substring with start index = 0 is 'ab', which is an anagram of 'ab'.
// The substring with start index = 1 is 'ba', which is an anagram of 'ab'.
// The substring with start index = 2 is 'ab', which is an anagram of 'ab'.
