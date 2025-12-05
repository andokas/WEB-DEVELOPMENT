// Merge Sort implementation using recursion

// Helper function to merge two sorted arrays
function merge(left, right) {
  const result = [];
  let leftIndex = 0;
  let rightIndex = 0;
  
  // Compare elements from left and right arrays and merge in sorted order
  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] < right[rightIndex]) {
      result.push(left[leftIndex]);
      leftIndex++;
    } else {
      result.push(right[rightIndex]);
      rightIndex++;
    }
  }
  
  // Add remaining elements from left array (if any)
  while (leftIndex < left.length) {
    result.push(left[leftIndex]);
    leftIndex++;
  }
  
  // Add remaining elements from right array (if any)
  while (rightIndex < right.length) {
    result.push(right[rightIndex]);
    rightIndex++;
  }
  
  return result;
}

// Recursive merge sort function
function mergeSort(arr) {
  // Base case: arrays with 0 or 1 element are already sorted
  if (arr.length <= 1) {
    return arr;
  }
  
  // Split the array in half
  const mid = Math.floor(arr.length / 2);
  const left = arr.slice(0, mid);
  const right = arr.slice(mid);
  
  // Recursively sort both halves and merge them
  return merge(mergeSort(left), mergeSort(right));
}

// Test cases
console.log("=== Testing mergeSort ===");
console.log("mergeSort([]):", mergeSort([]));
console.log("mergeSort([73]):", mergeSort([73]));
console.log("mergeSort([1, 2, 3, 4, 5]):", mergeSort([1, 2, 3, 4, 5]));
console.log("mergeSort([3, 2, 1, 13, 8, 5, 0, 1]):", mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log("mergeSort([105, 79, 100, 110]):", mergeSort([105, 79, 100, 110]));

// Additional test cases
console.log("\n=== Additional Tests ===");
console.log("mergeSort([5, 4, 3, 2, 1]):", mergeSort([5, 4, 3, 2, 1]));
console.log("mergeSort([10, -5, 0, 3, -2]):", mergeSort([10, -5, 0, 3, -2]));
console.log("mergeSort([7, 7, 7, 7]):", mergeSort([7, 7, 7, 7]));
