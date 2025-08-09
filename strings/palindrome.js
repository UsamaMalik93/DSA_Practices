// Given an integer x, return true if x is a palindrome, and false otherwise

// Example 1:
// Input: x = 121
// Output: true
// Explanation: 121 reads as 121 from left to right and from right to left.

function isPalindrome(str) {
  const n = str.length;
  if (!n) return false;
  let toLowerCase = "";
  for (let i = 0; i < n; i++) {
    if (str[i] >= "A" && str[i] <= "Z")
      String.fromCharCode(str[i].charCodeAt(0) + 32);
    toLowerCase += str[i];
  }
  let start = 0;
  let end = n - 1;
  while (start < end) {
    if (toLowerCase[start] !== toLowerCase[end]) return false;
    start++;
    end--;
  }
  return true;
}

console.log(isPalindrome(121));
console.log(isPalindrome("123"));
console.log(isPalindrome("AEA"));
console.log(isPalindrome("@6@"));
