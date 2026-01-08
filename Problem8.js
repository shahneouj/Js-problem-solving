// Problem 8: Capitalize First Letter of Each Word

// Write a function that capitalizes the first letter of each word in a string.

// Example:

//     Input: "hello world"
//     Output: "Hello World"

function capitalize(params) {
  const arr = params.split(" ");
  for (let i = 0; i < arr.length; i++) {
    arr[i] = arr[i][0].toUpperCase() + arr[i].substr(1);
  }
  const result = arr.join(' ')
  console.log(result);
}
capitalize("hello world")