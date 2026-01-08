// Problem 4: Find the Maximum Number

// Write a function that takes an array of numbers and returns the largest number.

// Example:

//     Input: [5, 1, 9, 3]
//     Output: 9
function maximum(arr) {
  // use the Math.max function and spred the arr in the function it will give the max number
  let x = Math.max(...arr);
  console.log(x);
}
maximum([5, 1, 9, 3])