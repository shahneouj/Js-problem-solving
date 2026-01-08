// Problem 7: Find Even Numbers in an Array

// Write a function that returns all even numbers from a given array.

// Example:

//     Input: [1, 2, 3, 4, 5, 6]
//     Output: [2, 4, 6]

function findEven(array) {
  let even = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 == 0)
      even.push(array[i]);
  }
  console.log(even);
}
findEven([1, 2, 3, 4, 5, 6])