// Problem 3: Check for Palindrome

// Write a function that checks if a string is a palindrome (reads the same forward and backward).

// Example:

//     Input: "madam"
//     Output: true
//     Input: "hello"
//     Output: false

function palindrome(str) {
  // reverse the word and match the word with the old word see if it match or not
  const arryStr = str.split('').reverse().join('');
  const result = str === arryStr ? true : false;
  console.log(result);
}
palindrome("madam")