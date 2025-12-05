class Node {
  constructor(value = null) {
    this.value = value;
    this.nextNode = null;
  }
}

class LinkedList {
  constructor() {
    this.headNode = null;
  }

  // Adds a new node containing value to the end of the list
  append(value) {
    const newNode = new Node(value);
    
    if (this.headNode === null) {
      this.headNode = newNode;
      return;
    }
    
    let current = this.headNode;
    while (current.nextNode !== null) {
      current = current.nextNode;
    }
    current.nextNode = newNode;
  }

  // Adds a new node containing value to the start of the list
  prepend(value) {
    const newNode = new Node(value);
    newNode.nextNode = this.headNode;
    this.headNode = newNode;
  }

  // Returns the total number of nodes in the list
  size() {
    let count = 0;
    let current = this.headNode;
    
    while (current !== null) {
      count++;
      current = current.nextNode;
    }
    
    return count;
  }

  // Returns the first node in the list
  head() {
    return this.headNode;
  }

  // Returns the last node in the list
  tail() {
    if (this.headNode === null) {
      return null;
    }
    
    let current = this.headNode;
    while (current.nextNode !== null) {
      current = current.nextNode;
    }
    
    return current;
  }

  // Returns the node at the given index
  at(index) {
    if (index < 0) {
      return null;
    }
    
    let current = this.headNode;
    let currentIndex = 0;
    
    while (current !== null) {
      if (currentIndex === index) {
        return current;
      }
      current = current.nextNode;
      currentIndex++;
    }
    
    return null;
  }

  // Removes the last element from the list
  pop() {
    if (this.headNode === null) {
      return;
    }
    
    if (this.headNode.nextNode === null) {
      this.headNode = null;
      return;
    }
    
    let current = this.headNode;
    while (current.nextNode.nextNode !== null) {
      current = current.nextNode;
    }
    current.nextNode = null;
  }

  // Returns true if the passed in value is in the list
  contains(value) {
    let current = this.headNode;
    
    while (current !== null) {
      if (current.value === value) {
        return true;
      }
      current = current.nextNode;
    }
    
    return false;
  }

  // Returns the index of the node containing value, or null if not found
  find(value) {
    let current = this.headNode;
    let index = 0;
    
    while (current !== null) {
      if (current.value === value) {
        return index;
      }
      current = current.nextNode;
      index++;
    }
    
    return null;
  }

  // Represents the LinkedList as a string
  toString() {
    let result = '';
    let current = this.headNode;
    
    while (current !== null) {
      result += `( ${current.value} ) -> `;
      current = current.nextNode;
    }
    
    result += 'null';
    return result;
  }

  // Extra Credit: Inserts a new node with the provided value at the given index
  insertAt(value, index) {
    if (index < 0) {
      return;
    }
    
    if (index === 0) {
      this.prepend(value);
      return;
    }
    
    const newNode = new Node(value);
    const previousNode = this.at(index - 1);
    
    if (previousNode === null) {
      return;
    }
    
    newNode.nextNode = previousNode.nextNode;
    previousNode.nextNode = newNode;
  }

  // Extra Credit: Removes the node at the given index
  removeAt(index) {
    if (index < 0 || this.headNode === null) {
      return;
    }
    
    if (index === 0) {
      this.headNode = this.headNode.nextNode;
      return;
    }
    
    const previousNode = this.at(index - 1);
    
    if (previousNode === null || previousNode.nextNode === null) {
      return;
    }
    
    previousNode.nextNode = previousNode.nextNode.nextNode;
  }
}

module.exports = LinkedList;
