// Problem 5: Remove Duplicates from an Array

// Write a function that removes all duplicate numbers from an array.

// Example:

//     Input: [1, 2, 2, 3, 4, 4]
//     Output: [1, 2, 3, 4]

function removeDuplicat(array) {
  //simple filter the array and make it new array filter the with the first and second itme and make it match if match then remove the itme for the array
  const newarry = array.filter((item, index) => array.indexOf(item) === index);
  console.log(newarry);
}
removeDuplicat([1, 2, 2, 3, 4, 4])