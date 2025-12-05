const HashMap = require('./HashMap');

console.log('=== Creating HashMap with load factor 0.75 ===');
const test = new HashMap();

console.log('\n=== Populating HashMap with 12 entries (will reach 0.75 load factor) ===');
test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log(`Current length: ${test.length()}`);
console.log(`Current capacity: ${test.capacity}`);
console.log(`Current load: ${(test.length() / test.capacity).toFixed(2)}`);

console.log('\n=== Testing overwrites (should not change length or capacity) ===');
test.set('apple', 'crimson');
test.set('banana', 'bright yellow');
test.set('carrot', 'dark orange');

console.log(`Length after overwrites: ${test.length()}`);
console.log(`Capacity after overwrites: ${test.capacity}`);
console.log(`Apple value: ${test.get('apple')}`);
console.log(`Banana value: ${test.get('banana')}`);
console.log(`Carrot value: ${test.get('carrot')}`);

console.log('\n=== Adding 13th entry (should trigger growth) ===');
test.set('moon', 'silver');

console.log(`Length after growth: ${test.length()}`);
console.log(`Current capacity: ${test.capacity}`);
console.log(`Current load: ${(test.length() / test.capacity).toFixed(2)}`);

console.log('\n=== Testing overwrites after growth ===');
test.set('moon', 'bright silver');
test.set('lion', 'yellow gold');

console.log(`Length after overwrites: ${test.length()}`);
console.log(`Moon value: ${test.get('moon')}`);
console.log(`Lion value: ${test.get('lion')}`);

console.log('\n=== Testing get() method ===');
console.log(`get('dog'): ${test.get('dog')}`);
console.log(`get('elephant'): ${test.get('elephant')}`);
console.log(`get('nonexistent'): ${test.get('nonexistent')}`);

console.log('\n=== Testing has() method ===');
console.log(`has('frog'): ${test.has('frog')}`);
console.log(`has('grape'): ${test.has('grape')}`);
console.log(`has('pizza'): ${test.has('pizza')}`);

console.log('\n=== Testing remove() method ===');
console.log(`remove('hat'): ${test.remove('hat')}`);
console.log(`Length after removing 'hat': ${test.length()}`);
console.log(`has('hat'): ${test.has('hat')}`);
console.log(`remove('nonexistent'): ${test.remove('nonexistent')}`);

console.log('\n=== Testing keys() method ===');
console.log('Keys:', test.keys());

console.log('\n=== Testing values() method ===');
console.log('Values:', test.values());

console.log('\n=== Testing entries() method ===');
console.log('Entries:', test.entries());

console.log('\n=== Testing length() method ===');
console.log(`Total entries: ${test.length()}`);

console.log('\n=== Testing clear() method ===');
test.clear();
console.log(`Length after clear: ${test.length()}`);
console.log(`Keys after clear: ${test.keys()}`);
console.log(`has('apple') after clear: ${test.has('apple')}`);

console.log('\n=== All tests completed! ===');
