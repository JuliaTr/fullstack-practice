/*
New cashiers at our restaurant aren't great at using the space bar or capitalizing words. Hence, their orders look like this:

`'milkshakepizzachickenfriescokeburgerpizzasandwichmilkshake'`

The kitchen staff prefers orders formatted with spaces and capitalized words like:

`'Burger Fries Chicken Pizza Pizza Sandwich Milkshake Milkshake Coke'`

Create a function `formatOrder` that:

1. Takes a non-empty string `order`.
2. Returns a string formatted per below rules:
  - Each item starts with a capital letter.
  - Items are separated by single spaces.
  - Items follow the same order as on the menu.

Here's the restaurant menu:
1. Burger
2. Fries
3. Chicken
4. Pizza
5. Sandwich
6. Onion rings
7. Milkshake
8. Coke
*/

const WORDS_SEARCH = [
  'Burger', 'Fries', 'Chicken',
  'Pizza', 'Sandwich', 'Onionrings','Milkshake', 'Coke',
];

function searchWords(string) {
  const regex = new RegExp(WORDS_SEARCH.join('|'), 'gi');
  const matches = string.match(regex);

  return matches;
}

function formatOrder(string) {
  const words = searchWords(string);
  const capitalizedWords = words.map((word) => {
    return word.replace(word[0], word[0].toUpperCase());
  });

  capitalizedWords.sort((word1, word2) => {
    return WORDS_SEARCH.indexOf(word1) - WORDS_SEARCH.indexOf(word2);
  });

  return capitalizedWords.join(' ');
}

console.log(formatOrder('pizzasandwichcoke')); 
// 'Pizza Sandwich Coke'

console.log(formatOrder('milkshakefriespizzaburger')); 
// 'Burger Fries Pizza Milkshake'

console.log(formatOrder('onionringscokeonionrings')); 
// 'Onionrings Onionrings Coke'
