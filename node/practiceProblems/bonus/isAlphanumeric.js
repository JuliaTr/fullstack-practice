/*
Create a function `isAlphanumeric` that:

1. Accepts a string `str`.
2. Checks whether it is alphanumeric based on the following conditions:
  - It should have at least one character (an empty string is not valid).
  - Allowed characters are uppercase and lowercase Latin letters and digits from `0` to `9`.
  - Whitespaces and special symbols are not allowed.

3. Returns `true` if `str` is alphanumeric, otherwise, returns `false`.
*/

function isAlphanumeric(str) {
  if (str.length === 0) {
    return false;
  }
}

isAlphanumeric('abCDefG') === true
isAlphanumeric('a1b2c3') === true
isAlphanumeric('test input') === false
isAlphanumeric('What?') === false
isAlphanumeric('') === false
