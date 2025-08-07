// You are given a large integer represented as an integer array digits, where each digits[i] is the ith digit of the integer. The digits are ordered from most significant to least significant in left-to-right order. The large integer does not contain any leading 0's.
// Increment the large integer by one and return the resulting array of digits.

// Example 1:
// Input: digits = [1,2,3]
// Output: [1,2,4]
// Explanation: The array represents the integer 123.
// Incrementing by one gives 123 + 1 = 124.
// Thus, the result should be [1,2,4].

/**
 * @param {number[]} digits
 * @return {number[]}
 */
function plusOne(digits) {
  const n = digits.length;
  for (let i = n - 1; i >= 0; i--) {
    if (digits[i] < 9) {
      digits[i] += 1;
      return digits; // this early return makes it only to add 1 to last item
    } else digits[i] = 0; // this is for case where digit is 9 & below code for [9]->[1,0]
  }
  let result = new Array(n + 1);
  result[0] = 1;
  for (let i = 1; i < result.length; i++) {
    result[i] = 0;
  }
  return result;
}

console.log(plusOne([1, 2, 3]));
console.log(plusOne([9]));
