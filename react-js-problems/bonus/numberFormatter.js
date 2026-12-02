/*
Create a function `formatNumber` that:

Accepts a non-empty string `template`.
Accepts an optional parameter `number`, which is an integer to be formatted according to the `template`.

Rules:
  - The template can contain letters, other numbers, special characters, and spaces.
  - Replace only alphabetical characters (both lower- and uppercase) with numbers.
  - If the `number` is not present, use the default value of `1234567890` to replace the letters.
  - If the given or default number is shorter than the template, repeat it until all the letters are replaced.

Example:
template = 'xxxx xxxx xx'
number = 1122334455
formatNumber = '1122 3344 55'
*/

const NUMBER_DEFAULT = '1234567890';

function formatNumber(template, number) {
  let phoneNumber = number;
  let formattedNumber = template;

  if (number === undefined) {
    phoneNumber = NUMBER_DEFAULT;
  } else {
    phoneNumber = String(number);
  }

  // console.log(phoneNumber)
  // console.log(formattedNumber)

  let idxTemplate = 0;
  let idxPhoneNumber = 0;

  while (idxTemplate < formattedNumber.length) {
    // console.log('~~~~~~~~~~~~~~~~~~~~~~~')
    // console.log('idxPhoneNumber:', idxPhoneNumber)

    const char = template[idxTemplate];

    if (char.match(/[a-z]/i)) {
      // console.log('print1')
      // console.log(phoneNumber[idxPhoneNumber])

      formattedNumber = formattedNumber.replace(char, phoneNumber[idxPhoneNumber]);

      // console.log(formattedNumber)

      idxPhoneNumber++;
    }

    if (idxPhoneNumber === phoneNumber.length) {
      idxPhoneNumber = 0;
    }

    idxTemplate++;
  }

  return formattedNumber;
}

console.log(formatNumber('xxx xxxxx xx')); 
//'123 45678 90' 
// 1234567890 is a default number

// console.log(formatNumber('+555 aaaa bbbb', 18031978)); 
// // '+555 1803 1978' 
// // numbers and special characters in template should not be replaced

// console.log(formatNumber('xxx yyy zzz', 4567)); // '456 745 674' 
// // if number is shorter than the template, repeat it to replace all the letters
