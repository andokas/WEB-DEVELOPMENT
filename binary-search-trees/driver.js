const { Tree } = require('./bst.js');

// Function to generate an array of random numbers
function generateRandomArray(size, max) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * max));
}

console.log('=== Binary Search Tree Driver Script ===\n');

// 1. Create a binary search tree from an array of random numbers < 100
console.log('1. Creating a binary search tree from random numbers < 100...');
const randomArray = generateRandomArray(15, 100);
console.log('Random array:', randomArray);
const tree = new Tree(randomArray);
console.log('\nTree structure:');
tree.prettyPrint();

// 2. Confirm that the tree is balanced
console.log('\n2. Checking if tree is balanced...');
console.log('Is balanced:', tree.isBalanced());

// 3. Print out all elements in level, pre, post, and in order
console.log('\n3. Printing elements in different traversal orders:');

console.log('\nLevel order:');
const levelOrder = [];
tree.levelOrderForEach((node) => levelOrder.push(node.data));
console.log(levelOrder.join(', '));

console.log('\nPre-order:');
const preOrder = [];
tree.preOrderForEach((node) => preOrder.push(node.data));
console.log(preOrder.join(', '));

console.log('\nPost-order:');
const postOrder = [];
tree.postOrderForEach((node) => postOrder.push(node.data));
console.log(postOrder.join(', '));

console.log('\nIn-order:');
const inOrder = [];
tree.inOrderForEach((node) => inOrder.push(node.data));
console.log(inOrder.join(', '));

// 4. Unbalance the tree by adding several numbers > 100
console.log('\n4. Unbalancing the tree by adding numbers > 100...');
const numbersToAdd = [101, 150, 200, 175, 250];
console.log('Adding:', numbersToAdd.join(', '));
numbersToAdd.forEach(num => tree.insert(num));
console.log('\nTree structure after insertions:');
tree.prettyPrint();

// 5. Confirm that the tree is unbalanced
console.log('\n5. Checking if tree is balanced...');
console.log('Is balanced:', tree.isBalanced());

// 6. Balance the tree by calling rebalance
console.log('\n6. Rebalancing the tree...');
tree.rebalance();
console.log('\nTree structure after rebalancing:');
tree.prettyPrint();

// 7. Confirm that the tree is balanced
console.log('\n7. Checking if tree is balanced...');
console.log('Is balanced:', tree.isBalanced());

// 8. Print out all elements in level, pre, post, and in order
console.log('\n8. Printing elements in different traversal orders (after rebalancing):');

console.log('\nLevel order:');
const levelOrder2 = [];
tree.levelOrderForEach((node) => levelOrder2.push(node.data));
console.log(levelOrder2.join(', '));

console.log('\nPre-order:');
const preOrder2 = [];
tree.preOrderForEach((node) => preOrder2.push(node.data));
console.log(preOrder2.join(', '));

console.log('\nPost-order:');
const postOrder2 = [];
tree.postOrderForEach((node) => postOrder2.push(node.data));
console.log(postOrder2.join(', '));

console.log('\nIn-order:');
const inOrder2 = [];
tree.inOrderForEach((node) => inOrder2.push(node.data));
console.log(inOrder2.join(', '));

console.log('\n=== Driver script completed successfully ===');
