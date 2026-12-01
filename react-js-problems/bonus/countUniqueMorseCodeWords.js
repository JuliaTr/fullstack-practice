/*
International Morse Code defines a standard encoding where each letter is mapped to a series of dots and dashes. For example, 'a' maps to '.-', 'b' maps to '-...', 'c' maps to '-.-.', and so on. Below is the full table for the 26 letters of the English alphabet:

['.-', '-...', '-.-.', '-..', '.', '..-.', '--.', '....', '..', '.---', '-.-', '.-..', '--', '-.', '---', '.--.', '--.-', '.-.', '...', '-', '..-', '...-', '.--', '-..-', '-.--', '--..']

Given a list of words, each word can be written as a concatenation of the Morse code for each of its letters. For example, the word 'cab' can be written as '-.-..--...' (which is the concatenation of '-.-.', '.-', and '-...'). We will refer to such a concatenation as the transformation of a word.

Create a function `countUniqueWords` that:

1. Accepts a list of words.
2. Returns the number of unique Morse code transformations for these words.

Example
countUniqueWords(['gin', 'zen', 'gig', 'msg']) === 2

Explanation:
The transformation of each word is:
'gin' -> '--...-.'
'zen' -> '--...-.'
'gig' -> '--...--.'
'msg' -> '--...--.'

There are 2 different transformations: '--...-.' and '--...--.'.
*/

const MORSE_ALPHABET = [
  '.-', '-...', '-.-.', '-..', '.', '..-.', '--.', '....', '..', '.---', '-.-', '.-..', '--', '-.', '---', '.--.', '--.-', '.-.', '...', '-', '..-', '...-', '.--', '-..-', '-.--', '--..'
];

const ENGLISH_ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

function convertEnglishWordsToMorse(words) {
  const morseWords = [];

  for (const word of words) {
    let morseWord = '';

    for (const char of word) {
      const charIdxInAlphabet = ENGLISH_ALPHABET.indexOf(char);

      morseWord += MORSE_ALPHABET[charIdxInAlphabet];
    }

    morseWords.push(morseWord);
    morseWord = '';
  }

  return morseWords;
}

function countFrequency(morseWords) {
  const frequencyMorseWords = {};

  for (const morseWord of morseWords) {
    if (frequencyMorseWords[morseWord]) {
      frequencyMorseWords[morseWord] += 1;
    } else {
      frequencyMorseWords[morseWord] = 1;
    }
  }

  return frequencyMorseWords;
}

function countUniqueWords(words) {
  if (words.length < 2) {
    return words.length;
  }

  // Convert English words to morse words
  const morseWords = convertEnglishWordsToMorse(words);

  // Count unique morse words
  const frequencyMorseWords = countFrequency(morseWords);

  return Object.keys(frequencyMorseWords).length;
}

console.log(countUniqueWords(['gin', 'zen', 'gig', 'msg'])); // 2
/*
'gin' -> '--...-.'
'zen' -> '--...-.'
'gig' -> '--...--.'
'msg' -> '--...--.'
*/
