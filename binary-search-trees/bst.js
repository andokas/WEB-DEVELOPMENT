// Node class for Binary Search Tree
class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

// Tree class for Binary Search Tree
class Tree {
  constructor(array) {
    // Remove duplicates and sort the array
    const uniqueSorted = [...new Set(array)].sort((a, b) => a - b);
    this.root = this.buildTree(uniqueSorted);
  }

  // Build a balanced binary search tree from sorted array
  buildTree(array) {
    if (array.length === 0) {
      return null;
    }

    const mid = Math.floor(array.length / 2);
    const node = new Node(array[mid]);

    node.left = this.buildTree(array.slice(0, mid));
    node.right = this.buildTree(array.slice(mid + 1));

    return node;
  }

  // Insert a value into the tree
  insert(value) {
    this.root = this._insertRec(this.root, value);
  }

  _insertRec(node, value) {
    // Base case: create new node
    if (node === null) {
      return new Node(value);
    }

    // Traverse the tree
    if (value < node.data) {
      node.left = this._insertRec(node.left, value);
    } else if (value > node.data) {
      node.right = this._insertRec(node.right, value);
    }
    // If value equals node.data, don't insert (no duplicates)

    return node;
  }

  // Delete a value from the tree
  deleteItem(value) {
    this.root = this._deleteRec(this.root, value);
  }

  _deleteRec(node, value) {
    if (node === null) {
      return null;
    }

    // Find the node to delete
    if (value < node.data) {
      node.left = this._deleteRec(node.left, value);
    } else if (value > node.data) {
      node.right = this._deleteRec(node.right, value);
    } else {
      // Node found - handle three cases
      
      // Case 1: Node has no children (leaf node)
      if (node.left === null && node.right === null) {
        return null;
      }

      // Case 2: Node has one child
      if (node.left === null) {
        return node.right;
      }
      if (node.right === null) {
        return node.left;
      }

      // Case 3: Node has two children
      // Find the inorder successor (smallest in the right subtree)
      const successor = this._findMin(node.right);
      node.data = successor.data;
      node.right = this._deleteRec(node.right, successor.data);
    }

    return node;
  }

  _findMin(node) {
    while (node.left !== null) {
      node = node.left;
    }
    return node;
  }

  // Find a node with the given value
  find(value) {
    return this._findRec(this.root, value);
  }

  _findRec(node, value) {
    if (node === null) {
      return null;
    }

    if (value === node.data) {
      return node;
    }

    if (value < node.data) {
      return this._findRec(node.left, value);
    } else {
      return this._findRec(node.right, value);
    }
  }

  // Level-order traversal (breadth-first)
  levelOrderForEach(callback) {
    if (!callback) {
      throw new Error('Callback is required');
    }

    if (this.root === null) {
      return;
    }

    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift();
      callback(node);

      if (node.left !== null) {
        queue.push(node.left);
      }
      if (node.right !== null) {
        queue.push(node.right);
      }
    }
  }

  // In-order traversal (left, root, right)
  inOrderForEach(callback) {
    if (!callback) {
      throw new Error('Callback is required');
    }
    this._inOrderRec(this.root, callback);
  }

  _inOrderRec(node, callback) {
    if (node === null) {
      return;
    }

    this._inOrderRec(node.left, callback);
    callback(node);
    this._inOrderRec(node.right, callback);
  }

  // Pre-order traversal (root, left, right)
  preOrderForEach(callback) {
    if (!callback) {
      throw new Error('Callback is required');
    }
    this._preOrderRec(this.root, callback);
  }

  _preOrderRec(node, callback) {
    if (node === null) {
      return;
    }

    callback(node);
    this._preOrderRec(node.left, callback);
    this._preOrderRec(node.right, callback);
  }

  // Post-order traversal (left, right, root)
  postOrderForEach(callback) {
    if (!callback) {
      throw new Error('Callback is required');
    }
    this._postOrderRec(this.root, callback);
  }

  _postOrderRec(node, callback) {
    if (node === null) {
      return;
    }

    this._postOrderRec(node.left, callback);
    this._postOrderRec(node.right, callback);
    callback(node);
  }

  // Get height of a node (number of edges in longest path to a leaf)
  height(value) {
    const node = this.find(value);
    if (node === null) {
      return null;
    }
    return this._heightRec(node);
  }

  _heightRec(node) {
    if (node === null) {
      return -1; // Height of null node is -1, so leaf nodes have height 0
    }

    const leftHeight = this._heightRec(node.left);
    const rightHeight = this._heightRec(node.right);

    return Math.max(leftHeight, rightHeight) + 1;
  }

  // Get depth of a node (number of edges from root to node)
  depth(value) {
    return this._depthRec(this.root, value, 0);
  }

  _depthRec(node, value, currentDepth) {
    if (node === null) {
      return null;
    }

    if (value === node.data) {
      return currentDepth;
    }

    if (value < node.data) {
      return this._depthRec(node.left, value, currentDepth + 1);
    } else {
      return this._depthRec(node.right, value, currentDepth + 1);
    }
  }

  // Check if the tree is balanced
  isBalanced() {
    return this._isBalancedRec(this.root) !== -1;
  }

  _isBalancedRec(node) {
    if (node === null) {
      return 0;
    }

    const leftHeight = this._isBalancedRec(node.left);
    if (leftHeight === -1) return -1;

    const rightHeight = this._isBalancedRec(node.right);
    if (rightHeight === -1) return -1;

    if (Math.abs(leftHeight - rightHeight) > 1) {
      return -1;
    }

    return Math.max(leftHeight, rightHeight) + 1;
  }

  // Rebalance the tree
  rebalance() {
    const nodes = [];
    this.inOrderForEach((node) => nodes.push(node.data));
    this.root = this.buildTree(nodes);
  }

  // Pretty print the tree structure
  prettyPrint(node = this.root, prefix = '', isLeft = true) {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      this.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    }
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
  }
}

module.exports = { Node, Tree };
