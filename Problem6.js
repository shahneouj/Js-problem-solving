// Problem 6: Sum of All Numbers in an Array

// Write a function that returns the sum of all numbers in an array.

// Example:

//     Input: [1, 2, 3, 4]
//     Output: 10

function sum(array) {
  // useing reduce fucntion to add the toatal to the current itaration
  const result = array.reduce((total, current) => total + current);
  console.log(result);
}
sum([1, 2, 3, 4])