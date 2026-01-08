// Problem 1: Reverse a String

// Write a function that takes a string and returns it reversed.

// Example:

//     Input: "hello"
//     Output: "olleh"


// function

function reverseStr(str) {
  // get str and make it in array then reverse the array and join them
  const arryStr = str.split('').reverse().join('');
  console.log(arryStr);
}
reverseStr("hello")