const LinkedList = require('./LinkedList');

console.log("=== Testing LinkedList ===\n");

// Create an instance of LinkedList
const list = new LinkedList();

// Test append()
console.log("1. Testing append():");
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
console.log(list.toString());
console.log("Expected: ( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null\n");

// Test size()
console.log("2. Testing size():");
console.log(`Size: ${list.size()}`);
console.log("Expected: 6\n");

// Test head()
console.log("3. Testing head():");
const headNode = list.head();
console.log(`Head value: ${headNode ? headNode.value : null}`);
console.log("Expected: dog\n");

// Test tail()
console.log("4. Testing tail():");
const tailNode = list.tail();
console.log(`Tail value: ${tailNode ? tailNode.value : null}`);
console.log("Expected: turtle\n");

// Test at(index)
console.log("5. Testing at(index):");
console.log(`Node at index 0: ${list.at(0) ? list.at(0).value : null}`);
console.log(`Node at index 2: ${list.at(2) ? list.at(2).value : null}`);
console.log(`Node at index 5: ${list.at(5) ? list.at(5).value : null}`);
console.log(`Node at index 10: ${list.at(10) ? list.at(10).value : null}`);
console.log("Expected: dog, parrot, turtle, null\n");

// Test contains()
console.log("6. Testing contains():");
console.log(`Contains 'cat': ${list.contains("cat")}`);
console.log(`Contains 'hamster': ${list.contains("hamster")}`);
console.log(`Contains 'fish': ${list.contains("fish")}`);
console.log("Expected: true, true, false\n");

// Test find()
console.log("7. Testing find():");
console.log(`Index of 'dog': ${list.find("dog")}`);
console.log(`Index of 'parrot': ${list.find("parrot")}`);
console.log(`Index of 'turtle': ${list.find("turtle")}`);
console.log(`Index of 'fish': ${list.find("fish")}`);
console.log("Expected: 0, 2, 5, null\n");

// Test prepend()
console.log("8. Testing prepend():");
list.prepend("bird");
console.log(list.toString());
console.log("Expected: ( bird ) -> ( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null\n");

// Test insertAt()
console.log("9. Testing insertAt():");
list.insertAt("rabbit", 3);
console.log(list.toString());
console.log("Expected: ( bird ) -> ( dog ) -> ( cat ) -> ( rabbit ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null\n");

// Test pop()
console.log("10. Testing pop():");
list.pop();
console.log(list.toString());
console.log("Expected: ( bird ) -> ( dog ) -> ( cat ) -> ( rabbit ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> null\n");

// Test removeAt()
console.log("11. Testing removeAt():");
list.removeAt(0); // Remove first element
console.log("After removing index 0:");
console.log(list.toString());
list.removeAt(2); // Remove middle element
console.log("After removing index 2:");
console.log(list.toString());
console.log("Expected: ( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> null\n");

// Test size() again after modifications
console.log("12. Testing size() after modifications:");
console.log(`Size: ${list.size()}`);
console.log("Expected: 5\n");

// Test edge cases
console.log("=== Testing Edge Cases ===\n");

// Test on empty list
const emptyList = new LinkedList();
console.log("13. Testing empty list:");
console.log(`Empty list toString: ${emptyList.toString()}`);
console.log(`Empty list size: ${emptyList.size()}`);
console.log(`Empty list head: ${emptyList.head()}`);
console.log(`Empty list tail: ${emptyList.tail()}`);
console.log("Expected: null, 0, null, null\n");

// Test pop on list with one element
const singleList = new LinkedList();
singleList.append("only");
console.log("14. Testing pop on single element list:");
console.log(`Before pop: ${singleList.toString()}`);
singleList.pop();
console.log(`After pop: ${singleList.toString()}`);
console.log("Expected: ( only ) -> null, then null\n");

console.log("=== All tests complete! ===");
