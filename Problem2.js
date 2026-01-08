// Problem 2: Count Vowels in a String

// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

// Example:

//     Input: "programming"
//     Output: 3

// make a function name vowelsCount
function vowelsCount(params) {
  // get the string and match with the regular expresion  arrys.match(/[aeiou]/gi)
  const matches = params.match(/[aeiou]/gi);
  const result = matches ? matches.length : 0;
  console.log("result", result);
}
vowelsCount("progrAmming")