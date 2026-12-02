/*
Create a function `getTopThree` that:

1. Takes a string `text`.
2. Returns an array of the three most recurring words, in the descending order (from most to least occurences).

Follow these rules:
   - text can contain uppercase and lowercase letters, punctuation marks, line-breaks (`'\n'`) and spaces.
  - Words with and without apostrophes should be treatead as different words (e.g., `'we\'re'` and `'were'` are different).
  - Words with and without line breaks should be treatead as same words (e.g., `'\nthis'` and `'this'` are identical).
  - Function should ignore case (e.g., `'cat'` and `'CaT'` are the same words).
  - Separated punctuation signs are not treated as words (for example, `' ! '` is not a word).
  - Result should have all the words in lowercase.
  - If there are different words that can be on the third place, return any of them.
  - If a text contains fewer than three unique words, then either the top 2 or top 1 words should be returned.
  - If a text contains no words, the function should return an empty array.
*/

function countOccurrences(arr) {
  const occurrences = {};

  for (const str of arr) {
    const trimmed = str.trim();

    if (str.match(/[^a-z]/g)) {
      continue;
    }

    if (occurrences[trimmed]) {
      occurrences[trimmed] += 1;
    } else {
      occurrences[trimmed] = 1;
    }
  }

  return occurrences;
}

function select3MostFrequentWords(result, arr) {
  for (let i = 0; i < 3; i++) {
    if (arr[i] === undefined) {
      break;
    }

    result.push(arr[i][0]);
  }

  return result;
}

function getTopThree(text) {
  const result = [];

  if (text.length === 0) {
    return result;
  }

  // Convert string to array of words
  const words = text.toLowerCase().split(' ');

  // Count occurrences
  const occurrences = countOccurrences(words);
  
  // Convert occurrences to array with keys and values
  const objToArr = Object.entries(occurrences);
  
  if (objToArr.length === 0) {
    return result;
  }

  // Sort by values
  objToArr.sort((a, b) => b[1] - a[1]);

  // Select 3 vost frequent words
  return select3MostFrequentWords(result, objToArr);
}

console.log(getTopThree('aa Aa B b B b c')); // ['b', 'aa', 'c']

console.log(getTopThree('get got got')); // ['got', 'get']

console.log(getTopThree('\nThat cat eats that \nmouse')); 
// ['that', 'cat', 'eats'] 
// ['that', 'cat', 'mouse'] or ['that', 'eats', 'mouse'] are also possible

console.log(getTopThree('& !!! ,')); 
// []  
// console.log(getTopThree('')); // []

// `should return an empty array if text contains only spaces`
const text = '     ';
console.log(getTopThree(text)); // []




// // Experiments:
// console.log(Number(',')); // NaN
// console.log(Number('!')); // NaN
// console.log(Number('')); // 0
// console.log(Number(' ')); // 0
// console.log(Number('aa')); // NaN
