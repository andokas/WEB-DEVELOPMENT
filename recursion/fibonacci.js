// Fibonacci using iteration
function fibs(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];
  
  const result = [0, 1];
  
  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  
  return result;
}

// Fibonacci using recursion
function fibsRec(n) {
  console.log("This was printed recursively");
  
  // Base cases
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];
  
  // Recursive case: get the previous sequence and add the next Fibonacci number
  const prevSequence = fibsRec(n - 1);
  const len = prevSequence.length;
  prevSequence.push(prevSequence[len - 1] + prevSequence[len - 2]);
  
  return prevSequence;
}

// Test cases
console.log("=== Testing fibs (iterative) ===");
console.log("fibs(8):", fibs(8));
console.log("fibs(1):", fibs(1));
console.log("fibs(2):", fibs(2));
console.log("fibs(5):", fibs(5));
console.log("fibs(10):", fibs(10));
console.log("fibs(0):", fibs(0));

console.log("\n=== Testing fibsRec (recursive) ===");
console.log("fibsRec(8):", fibsRec(8));
console.log("\nfibsRec(1):", fibsRec(1));
console.log("\nfibsRec(5):", fibsRec(5));
console.log("\nfibsRec(10):", fibsRec(10));
