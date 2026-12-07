/*
Beaches are filled with sand, water, fish, and sun, but... with how much of each, exactly? Abstract questions make for good tasks, so... let's create a function `getWordCount` that:

1. Takes a string `beach`.
2. Returns the number of times the words `sand`, `water`, `fish` and `sun` appear in said string — disregarding case.
*/

// Solution
const WORDS_SEARCH = ['sand', 'water', 'fish', 'sun'];

function getWordCount(beach) {
  const regex = new RegExp(WORDS_SEARCH.join('|'), 'gi');
  const matches = beach.match(regex);
  
  return matches ? matches.length : 0;
}

console.log(getWordCount('WatEr')); // 1
console.log(getWordCount('fishfish')); // 2
console.log(getWordCount('sunsunWatersomemoreSunandSAnd')); // 5 
console.log(getWordCount('ocean')); // 0




// Experiment
const SAND = 'sand';
const WATER = 'water';
const FISH = 'fish';
const SUN = 'sun';

function getWordCount(beach) {
  let count = 0;
  let temp = '';

  for (const char of beach.toLowerCase()) {
    temp += char;

    if (temp === SAND
        || temp === WATER
        || temp === FISH
        || temp === SUN
    ) {
      count++;
      temp = '';
    }
  }
  
  return count;
}

console.log(getWordCount('WatEr')); // 1
console.log(getWordCount('fishfish')); // 2
// console.log(getWordCount('sunsunWatersomemoreSunandSAnd')); // 5 
// doesn't work
console.log(getWordCount('ocean')); // 0
