/*
Create a function `dashatizeNumber` that:

1. Accepts a number `num`.
2. Returns a string with added dashes, following these rules:
  - If `num` is an integer, add dashes (`'-'`) before and after each odd integer of the `num`.
  - Do not begin or end the string with a dash.
  - If `num` is negative, remove the minus sign.
  - If `num` is not an integer, return a string `'NaN'`.
*/

function dashatizeNumber(num) {
  if (!Number.isInteger(num)) {
    return 'NaN';
  }

  let result = '';
  const str = String(num);

  for (let i = 0; i < str.length; i++) {
    const char = str[i];

    if (char.match(/[^0-9]/)) {
      continue;
    }

    const isOdd = Number(char) % 2 !== 0;

    if (!isOdd) {
      result += char;
      continue;
    }

    if (
        (i !== 0) 
        && (result[result.length - 1] !== '-')
    ) {
      result += '-';
    }

    result += char;

    if (i !== str.length - 1) {
      result += '-';
    }
  }

  return result;
}

console.log(dashatizeNumber(274));
// '2-7-4'

console.log(dashatizeNumber(5311)); 
// '5-3-1-1'

console.log(dashatizeNumber(86320)); 
//'86-3-20'

console.log(dashatizeNumber(-6)); // '6'
console.log(dashatizeNumber(5.7));
// 'NaN'

// `should add a dash after the first odd digit`
console.log(dashatizeNumber(32)); // '3-2'
