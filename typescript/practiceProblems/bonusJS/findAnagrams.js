/*
Two words are anagrams of each other if they both contain the same letters. For example:

'abba' & 'baab' === true
'abba' & 'bbaa' === true
'abba' & 'abbba' === false
'abba' & 'abca' === false

Write a function `findAnagrams` that accepts a string `word` and an array of strings `words`. You should return an array of all the anagrams or an empty array if there are none.
*/

function sortLetters(word) {
  return word.split('').sort().join('');
}

function findAnagrams(word, words) {
  const sortedInput = sortLetters(word);
  const anagrams = [];

  for (const searchWord of words) {
    if (sortedInput === sortLetters(searchWord)) {
      anagrams.push(searchWord);
    }
  }

  return anagrams;
}

console.log(findAnagrams('abba', ['aabb', 'abcd', 'bbaa', 'dada'])); 
// ['aabb', 'bbaa']

console.log(findAnagrams('racer', ['crazer', 'carer', 'racar', 'caers', 'racer'])); 
// ['carer', 'racer']

console.log(findAnagrams('laser', ['lazing', 'lazy',  'lacer'])); // []
