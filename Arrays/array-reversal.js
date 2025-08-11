function reverseArray(arr) {
  function reversalHelper(a) {
    let left = 0;
    let right = a.length - 1;
    while (left < right) {
      [a[left], a[right]] = [a[right], a[left]];
      left++;
      right--;
    }
  }
  reversalHelper(arr);
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray([arr[i]])) reverseArray(arr[i]);
  }
  return arr;
}
console.log("--> REVERSAL", reverseArray([3, 2, 1]));

console.log("--> REVERSAL", reverseArray([1, 3, 5, [8, 9, [0, 0, 3]]]));
console.log("--> REVERSAL", reverseArray([[9, 8, 7], 9, 5, 3, 5, 6, 6]));
