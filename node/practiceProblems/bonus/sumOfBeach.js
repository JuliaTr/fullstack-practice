/*
Beaches are filled with sand, water, fish, and sun, but... with how much of each, exactly? Abstract questions make for good tasks, so... let's create a function `getWordCount` that:

1. Takes a string `beach`.
2. Returns the number of times the words `sand`, `water`, `fish` and `sun` appear in said string — disregarding case.
*/

// Experiment
const SAND = 'sand';
const WATER = 'water';
const FISH = 'fish';
const SUN = 'sun';

function getWordCount(beach) {
  let count = 0;
  let temp = '';

  for (const char of beach.toLowerCase()) {
    // console.log('~~~~~~~~~~~~~~~~~~~~~')
    // console.log('temp:', temp)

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
