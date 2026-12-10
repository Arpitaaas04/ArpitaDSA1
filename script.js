
"use strict";

/* =========================================
   DSA VISUALIZER - MAIN JAVASCRIPT
========================================= */

const $ = (id) => document.getElementById(id);

const menu = $("structureMenu");
const title = $("pageTitle");
const nameHeading = $("structureName");
const description = $("structureDescription");
const concept = $("conceptText");
const operationSelect = $("operationSelect");
const fieldsContainer = $("fields");
const visualization = $("visualization");
const message = $("message");
const runBtn = $("runBtn");

let current = "stack";
let busy = false;

const data = {
  stack: [],
  queue: [],
  singly: [],
  doubly: [],
  circular: [],
  hash: Array.from({ length: 7 }, () => []),
  sparse: new Map(),
  binary: null,
  bst: null,
  avl: null,
  hanoi: []
};

const descriptions = {
  stack: {
    name: "Stack",
    description: "A linear data structure that follows the Last In, First Out (LIFO) principle.",
    concept: "A stack follows LIFO. The last element inserted is the first element removed. Insertion and deletion take place at the top.",
    time: "O(1)",
    space: "O(n)"
  },
  queue: {
    name: "Queue",
    description: "A linear data structure that follows the First In, First Out (FIFO) principle.",
    concept: "A queue follows FIFO. The first element inserted is the first element removed. Enqueue adds an element at the rear and dequeue removes an element from the front.",
    time: "O(1)",
    space: "O(n)"
  },
  singly: {
    name: "Singly Linked List",
    description: "A collection of nodes where each node stores data and a reference to the next node.",
    concept: "Each node contains data and a pointer to the next node. The last node points to NULL.",
    time: "O(n)",
    space: "O(n)"
  },
  doubly: {
    name: "Doubly Linked List",
    description: "A linked list in which each node connects to both its previous and next nodes.",
    concept: "Each node contains data, a pointer to the previous node and a pointer to the next node. Traversal is possible in both directions.",
    time: "O(n)",
    space: "O(n)"
  },
  circular: {
    name: "Circular Linked List",
    description: "A linked list where the last node points back to the first node.",
    concept: "In a circular linked list, the last node points to the first node instead of NULL, forming a circular structure.",
    time: "O(n)",
    space: "O(n)"
  },
  hash: {
    name: "Hash Table",
    description: "A data structure that uses a hash function to store and retrieve values efficiently.",
    concept: "A hash table maps keys to indexes using a hash function. This implementation uses separate chaining to handle collisions.",
    time: "O(1) average",
    space: "O(n)"
  },
  sparse: {
    name: "Sparse Matrix",
    description: "A matrix in which most of the elements are zero.",
    concept: "A sparse matrix stores non-zero elements to save memory. This visualizer uses a 4 × 4 matrix and displays its non-zero entries.",
    time: "O(1) per lookup",
    space: "O(k)"
  },
  hanoi: {
    name: "Tower of Hanoi",
    description: "A recursive puzzle that moves disks between three rods according to specific rules.",
    concept: "Move all disks from the source rod to the destination rod. Only one disk can be moved at a time, and a larger disk cannot be placed on a smaller disk.",
    time: "O(2ⁿ)",
    space: "O(n)"
  },
  binary: {
    name: "Binary Tree",
    description: "A tree data structure in which each node can have at most two children.",
    concept: "A binary tree contains nodes with at most two children: a left child and a right child. This visualizer inserts nodes level by level.",
    time: "O(n)",
    space: "O(n)"
  },
  bst: {
    name: "Binary Search Tree",
    description: "A binary tree where smaller values are stored on the left and larger values on the right.",
    concept: "A BST follows the ordering property: values smaller than a node go to its left subtree, while larger values go to its right subtree.",
    time: "O(log n) average",
    space: "O(n)"
  },
  avl: {
    name: "AVL Tree",
    description: "A self-balancing binary search tree that maintains balance using rotations.",
    concept: "An AVL tree is a self-balancing BST. The balance factor of each node is maintained between -1 and +1 using rotations.",
    time: "O(log n)",
    space: "O(n)"
  }
};

/* =========================================
   OPERATIONS AND INPUT FIELDS
========================================= */

const operations = {
  stack: [
    ["push", "Push", ["value"]],
    ["pop", "Pop", []],
    ["peek", "Peek", []],
    ["display", "Display", []]
  ],
  queue: [
    ["enqueue", "Enqueue", ["value"]],
    ["dequeue", "Dequeue", []],
    ["front", "Front", []],
    ["display", "Display", []]
  ],
  singly: [
    ["insertFront", "Insert at Beginning", ["value"]],
    ["insertEnd", "Insert at End", ["value"]],
    ["insertAt", "Insert at Position", ["value", "index"]],
    ["deleteFront", "Delete at Beginning", []],
    ["deleteEnd", "Delete at End", []],
    ["deleteAt", "Delete at Position", ["index"]],
    ["search", "Search", ["value"]],
    ["traverse", "Traverse", []]
  ],
  doubly: [
    ["insertFront", "Insert at Beginning", ["value"]],
    ["insertEnd", "Insert at End", ["value"]],
    ["insertAt", "Insert at Position", ["value", "index"]],
    ["deleteFront", "Delete at Beginning", []],
    ["deleteEnd", "Delete at End", []],
    ["deleteAt", "Delete at Position", ["index"]],
    ["search", "Search", ["value"]],
    ["traverse", "Traverse Forward", []],
    ["reverse", "Traverse Backward", []]
  ],
  circular: [
    ["insertFront", "Insert at Beginning", ["value"]],
    ["insertEnd", "Insert at End", ["value"]],
    ["insertAt", "Insert at Position", ["value", "index"]],
    ["deleteFront", "Delete at Beginning", []],
    ["deleteEnd", "Delete at End", []],
    ["deleteAt", "Delete at Position", ["index"]],
    ["search", "Search", ["value"]],
    ["traverse", "Traverse", []]
  ],
  hash: [
    ["insert", "Insert Key", ["value"]],
    ["search", "Search Key", ["value"]],
    ["delete", "Delete Key", ["value"]],
    ["display", "Display Table", []]
  ],
  sparse: [
    ["set", "Insert / Update Element", ["row", "col", "value"]],
    ["get", "Get Element", ["row", "col"]],
    ["delete", "Delete Element", ["row", "col"]],
    ["display", "Display Matrix", []]
  ],
  hanoi: [
    ["solve", "Solve Tower of Hanoi", ["disks"]]
  ],
  binary: [
    ["insert", "Insert Node", ["value"]],
    ["delete", "Delete Node", ["value"]],
    ["search", "Search Node", ["value"]],
    ["inorder", "Inorder Traversal", []],
    ["preorder", "Preorder Traversal", []],
    ["postorder", "Postorder Traversal", []],
    ["levelorder", "Level Order Traversal", []]
  ],
  bst: [
    ["insert", "Insert Node", ["value"]],
    ["delete", "Delete Node", ["value"]],
    ["search", "Search Node", ["value"]],
    ["inorder", "Inorder Traversal", []],
    ["preorder", "Preorder Traversal", []],
    ["postorder", "Postorder Traversal", []],
    ["levelorder", "Level Order Traversal", []]
  ],
  avl: [
    ["insert", "Insert Node", ["value"]],
    ["delete", "Delete Node", ["value"]],
    ["search", "Search Node", ["value"]],
    ["inorder", "Inorder Traversal", []],
    ["preorder", "Preorder Traversal", []],
    ["postorder", "Postorder Traversal", []],
    ["levelorder", "Level Order Traversal", []]
  ]
};

const fieldLabels = {
  value: "Value",
  index: "Position (starting from 0)",
  row: "Row (1–4)",
  col: "Column (1–4)",
  disks: "Number of Disks (1–6)"
};

const fieldTypes = {
  value: "text",
  index: "number",
  row: "number",
  col: "number",
  disks: "number"
};

/* =========================================
   NAVIGATION
========================================= */

menu.addEventListener("click", (event) => {
  const button = event.target.closest(".nav-btn");
  if (!button || busy) return;

  current = button.dataset.structure;

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn === button);
  });

  updatePage();
});

function updatePage() {
  const info = descriptions[current];

  title.textContent = info.name;
  nameHeading.textContent = info.name;
  description.textContent = info.description;
  concept.textContent = info.concept;
  $("timeComplexity").textContent = info.time;
  $("spaceComplexity").textContent = info.space;
  $("complexity").querySelector("strong").textContent = info.time;

  operationSelect.innerHTML = "";

  operations[current].forEach(([key, label]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = label;
    operationSelect.appendChild(option);
  });

  updateFields();
  render();
  setMessage("Ready. Choose an operation.", "");
}

operationSelect.addEventListener("change", updateFields);

function updateFields() {
  const selected = operations[current].find(
    (item) => item[0] === operationSelect.value
  );

  fieldsContainer.innerHTML = "";

  if (!selected) return;

  selected[2].forEach((field) => {
    const wrapper = document.createElement("div");
    wrapper.className = "field" +
      (selected[2].length === 1 ? " full" : "");

    const label = document.createElement("label");
    label.textContent = fieldLabels[field];

    const input = document.createElement("input");
    input.id = "field-" + field;
    input.type = fieldTypes[field];
    input.placeholder = "Enter " + fieldLabels[field].toLowerCase();

    if (field === "index") input.min = "0";
    if (field === "row" || field === "col") {
      input.min = "1";
      input.max = "4";
    }
    if (field === "disks") {
      input.min = "1";
      input.max = "6";
    }

    wrapper.append(label, input);
    fieldsContainer.appendChild(wrapper);
  });
}

function getField(field) {
  const input = $("field-" + field);
  if (!input) return null;
  return input.value.trim();
}

function numberField(field, min, max) {
  const raw = getField(field);

  if (raw === null || raw === "") {
    throw new Error("Please enter " + fieldLabels[field] + ".");
  }

  const value = Number(raw);

  if (!Number.isInteger(value) || value < min || value > max) {
    throw new Error(
      fieldLabels[field] + " must be a whole number between " +
      min + " and " + max + "."
    );
  }

  return value;
}

function valueField() {
  const value = getField("value");

  if (value === null || value === "") {
    throw new Error("Please enter a value.");
  }

  return value;
}

function setMessage(text, type) {
  message.textContent = text;
  message.className = "message " + (type || "");
}

/* =========================================
   GENERAL HELPERS
========================================= */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function emptyState() {
  return `
    <div class="empty-state">
      <div class="empty-symbol">◇</div>
      <h3>Structure is Empty</h3>
      <p>Perform an insertion operation to begin.</p>
    </div>
  `;
}

/* =========================================
   STACK AND QUEUE
========================================= */

function runStack(operation) {
  const stack = data.stack;

  switch (operation) {
    case "push":
      if (stack.length >= 12) throw new Error("Stack is full.");
      stack.push(valueField());
      return "Element pushed onto the stack.";

    case "pop":
      if (!stack.length) throw new Error("Stack underflow.");
      return "Popped element: " + stack.pop();

    case "peek":
      if (!stack.length) throw new Error("Stack is empty.");
      return "Top element: " + stack[stack.length - 1];

    case "display":
      return stack.length
        ? "Stack elements: " + stack.slice().reverse().join(" → ")
        : "Stack is empty.";
  }
}

function runQueue(operation) {
  const queue = data.queue;

  switch (operation) {
    case "enqueue":
      if (queue.length >= 12) throw new Error("Queue is full.");
      queue.push(valueField());
      return "Element inserted at the rear of the queue.";

    case "dequeue":
      if (!queue.length) throw new Error("Queue underflow.");
      return "Dequeued element: " + queue.shift();

    case "front":
      if (!queue.length) throw new Error("Queue is empty.");
      return "Front element: " + queue[0];

    case "display":
      return queue.length
        ? "Queue: " + queue.join(" → ")
        : "Queue is empty.";
  }
}

/* =========================================
   LINKED LISTS
========================================= */

function runList(operation) {
  const list = data[current];

  switch (operation) {
    case "insertFront":
      list.unshift(valueField());
      return "Element inserted at the beginning.";

    case "insertEnd":
      list.push(valueField());
      return "Element inserted at the end.";

    case "insertAt": {
      const index = numberField("index", 0, list.length);
      list.splice(index, 0, valueField());
      return "Element inserted at position " + index + ".";
    }

    case "deleteFront":
      if (!list.length) throw new Error("List is empty.");
      return "Deleted element: " + list.shift();

    case "deleteEnd":
      if (!list.length) throw new Error("List is empty.");
      return "Deleted element: " + list.pop();

    case "deleteAt": {
      if (!list.length) throw new Error("List is empty.");
      const index = numberField("index", 0, list.length - 1);
      return "Deleted element: " + list.splice(index, 1)[0];
    }

    case "search": {
      const value = valueField();
      const index = list.indexOf(value);
      return index >= 0
        ? "Value found at position " + index + "."
        : "Value not found.";
    }

    case "traverse":
      return list.length
        ? "Traversal: " + list.join(" → ")
        : "List is empty.";

    case "reverse":
      return list.length
        ? "Reverse traversal: " + list.slice().reverse().join(" ← ")
        : "List is empty.";
  }
}

/* =========================================
   HASH TABLE - SEPARATE CHAINING
========================================= */

function hashIndex(key) {
  let total = 0;

  for (const character of String(key)) {
    total += character.charCodeAt(0);
  }

  return total % data.hash.length;
}

function runHash(operation) {
  const table = data.hash;

  switch (operation) {
    case "insert": {
      const key = valueField();
      const index = hashIndex(key);

      if (table[index].includes(key)) {
        throw new Error("Key already exists.");
      }

      table[index].push(key);
      return "Key inserted into bucket " + index + ".";
    }

    case "search": {
      const key = valueField();
      const index = hashIndex(key);

      return table[index].includes(key)
        ? "Key found in bucket " + index + "."
        : "Key not found.";
    }

    case "delete": {
      const key = valueField();
      const index = hashIndex(key);
      const position = table[index].indexOf(key);

      if (position === -1) throw new Error("Key not found.");

      table[index].splice(position, 1);
      return "Key deleted from bucket " + index + ".";
    }

    case "display":
      return "Hash table displayed. Total buckets: " + table.length + ".";
  }
}

/* =========================================
   SPARSE MATRIX
========================================= */

function matrixKey(row, col) {
  return row + "," + col;
}

function runSparse(operation) {
  const row = operation === "display" ? null : numberField("row", 1, 4);
  const col = operation === "display" ? null : numberField("col", 1, 4);
  const key = row === null ? null : matrixKey(row, col);

  switch (operation) {
    case "set": {
      const value = Number(valueField());

      if (!Number.isFinite(value)) {
        throw new Error("Enter a valid numeric matrix value.");
      }

      if (value === 0) data.sparse.delete(key);
      else data.sparse.set(key, value);

      return value === 0
        ? "Zero stored by removing the non-zero entry."
        : "Matrix element updated successfully.";
    }

    case "get":
      return "Element at (" + row + ", " + col + ") = " +
        (data.sparse.get(key) ?? 0);

    case "delete":
      if (!data.sparse.has(key)) {
        throw new Error("No non-zero element exists at this position.");
      }

      data.sparse.delete(key);
      return "Matrix element deleted.";

    case "display":
      return "Sparse matrix displayed.";
  }
}

/* =========================================
   TREE NODE HELPERS
========================================= */

function newNode(value) {
  return {
    value: Number(value),
    left: null,
    right: null,
    height: 1
  };
}

function height(node) {
  return node ? node.height : 0;
}

function updateHeight(node) {
  node.height = 1 + Math.max(height(node.left), height(node.right));
}

function balanceFactor(node) {
  return node ? height(node.left) - height(node.right) : 0;
}

function rotateRight(y) {
  const x = y.left;
  const middle = x.right;

  x.right = y;
  y.left = middle;

  updateHeight(y);
  updateHeight(x);

  return x;
}

function rotateLeft(x) {
  const y = x.right;
  const middle = y.left;

  y.left = x;
  x.right = middle;

  updateHeight(x);
  updateHeight(y);

  return y;
}

/* =========================================
   BINARY SEARCH TREE
========================================= */

function bstInsert(root, value) {
  if (!root) return newNode(value);

  if (value < root.value) {
    root.left = bstInsert(root.left, value);
  } else if (value > root.value) {
    root.right = bstInsert(root.right, value);
  } else {
    throw new Error("Duplicate values are not allowed.");
  }

  return root;
}

function minNode(root) {
  let currentNode = root;

  while (currentNode && currentNode.left) {
    currentNode = currentNode.left;
  }

  return currentNode;
}

function bstDelete(root, value) {
  if (!root) return null;

  if (value < root.value) {
    root.left = bstDelete(root.left, value);
  } else if (value > root.value) {
    root.right = bstDelete(root.right, value);
  } else {
    if (!root.left) return root.right;
    if (!root.right) return root.left;

    const successor = minNode(root.right);
    root.value = successor.value;
    root.right = bstDelete(root.right, successor.value);
  }

  return root;
}

/* =========================================
   AVL TREE
========================================= */

function avlInsert(root, value) {
  if (!root) return newNode(value);

  if (value < root.value) {
    root.left = avlInsert(root.left, value);
  } else if (value > root.value) {
    root.right = avlInsert(root.right, value);
  } else {
    throw new Error("Duplicate values are not allowed.");
  }

  updateHeight(root);

  const balance = balanceFactor(root);

  if (balance > 1 && value < root.left.value) {
    return rotateRight(root);
  }

  if (balance < -1 && value > root.right.value) {
    return rotateLeft(root);
  }

  if (balance > 1 && value > root.left.value) {
    root.left = rotateLeft(root.left);
    return rotateRight(root);
  }

  if (balance < -1 && value < root.right.value) {
    root.right = rotateRight(root.right);
    return rotateLeft(root);
  }

  return root;
}

function avlDelete(root, value) {
  if (!root) return null;

  if (value < root.value) {
    root.left = avlDelete(root.left, value);
  } else if (value > root.value) {
    root.right = avlDelete(root.right, value);
  } else {
    if (!root.left) return root.right;
    if (!root.right) return root.left;

    const successor = minNode(root.right);
    root.value = successor.value;
    root.right = avlDelete(root.right, successor.value);
  }

  updateHeight(root);

  const balance = balanceFactor(root);

  if (balance > 1 && balanceFactor(root.left) >= 0) {
    return rotateRight(root);
  }

  if (balance > 1 && balanceFactor(root.left) < 0) {
    root.left = rotateLeft(root.left);
    return rotateRight(root);
  }

  if (balance < -1 && balanceFactor(root.right) <= 0) {
    return rotateLeft(root);
  }

  if (balance < -1 && balanceFactor(root.right) > 0) {
    root.right = rotateRight(root.right);
    return rotateLeft(root);
  }

  return root;
}

/* =========================================
   BINARY TREE
   Inserts level by level
========================================= */

function binaryInsert(root, value) {
  const node = newNode(value);

  if (!root) return node;

  const queue = [root];

  while (queue.length) {
    const currentNode = queue.shift();

    if (!currentNode.left) {
      currentNode.left = node;
      return root;
    }

    queue.push(currentNode.left);

    if (!currentNode.right) {
      currentNode.right = node;
      return root;
    }

    queue.push(currentNode.right);
  }

  return root;
}

function binaryDelete(root, value) {
  if (!root) throw new Error("Tree is empty.");

  const queue = [{ node: root, parent: null }];
  let target = null;
  let deepest = null;

  while (queue.length) {
    const item = queue.shift();
    deepest = item;

    if (item.node.value === value && !target) {
      target = item;
    }

    if (item.node.left) {
      queue.push({ node: item.node.left, parent: item.node });
    }

    if (item.node.right) {
      queue.push({ node: item.node.right, parent: item.node });
    }
  }

  if (!target) throw new Error("Value not found.");

  if (deepest.node === root && !deepest.parent) {
    return null;
  }

  target.node.value = deepest.node.value;

  if (deepest.parent.left === deepest.node) {
    deepest.parent.left = null;
  } else {
    deepest.parent.right = null;
  }

  return root;
}

/* =========================================
   TREE SEARCH AND TRAVERSALS
========================================= */

function findTreeNode(root, value) {
  if (!root) return false;

  if (root.value === value) return true;

  return findTreeNode(root.left, value) ||
    findTreeNode(root.right, value);
}

function treeTraversal(root, order, result = []) {
  if (!root) return result;

  if (order === "preorder") result.push(root.value);

  treeTraversal(root.left, order, result);

  if (order === "inorder") result.push(root.value);

  treeTraversal(root.right, order, result);

  if (order === "postorder") result.push(root.value);

  return result;
}

function levelOrder(root) {
  if (!root) return [];

  const result = [];
  const queue = [root];

  while (queue.length) {
    const node = queue.shift();
    result.push(node.value);

    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }

  return result;
}

/* =========================================
   TREE OPERATIONS
========================================= */

function runTree(operation) {
  let root = data[current];

  if (["insert", "delete", "search"].includes(operation)) {
    const value = Number(valueField());

    if (!Number.isFinite(value)) {
      throw new Error("Enter a valid numeric value.");
    }

    if (operation === "insert") {
      if (current === "binary") {
        data.binary = binaryInsert(root, value);
      } else if (current === "bst") {
        data.bst = bstInsert(root, value);
      } else {
        data.avl = avlInsert(root, value);
      }

      return "Node " + value + " inserted successfully.";
    }

    if (operation === "delete") {
      if (!root) throw new Error("Tree is empty.");

      if (current === "binary") {
        data.binary = binaryDelete(root, value);
      } else if (current === "bst") {
        if (!findBST(root, value)) throw new Error("Value not found.");
        data.bst = bstDelete(root, value);
      } else {
        if (!findBST(root, value)) throw new Error("Value not found.");
        data.avl = avlDelete(root, value);
      }

      return "Node " + value + " deleted successfully.";
    }

    return findTreeNode(root, value)
      ? "Value " + value + " found in the tree."
      : "Value not found in the tree.";
  }

  if (!root) throw new Error("Tree is empty.");

  if (operation === "levelorder") {
    return "Level order: " + levelOrder(root).join(" → ");
  }

  return operation.charAt(0).toUpperCase() +
    operation.slice(1) + ": " +
    treeTraversal(root, operation).join(" → ");
}

function findBST(root, value) {
  let currentNode = root;

  while (currentNode) {
    if (value === currentNode.value) return true;

    currentNode = value < currentNode.value
      ? currentNode.left
      : currentNode.right;
  }

  return false;
}

/* =========================================
   TOWER OF HANOI
========================================= */

function hanoiMoves(n, source, auxiliary, destination, moves) {
  if (n === 0) return;

  hanoiMoves(n - 1, source, destination, auxiliary, moves);
  moves.push([source, destination]);
  hanoiMoves(n - 1, auxiliary, source, destination, moves);
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function solveHanoi() {
  const n = numberField("disks", 1, 6);
  const pegs = [[], [], []];

  for (let disk = n; disk >= 1; disk--) {
    pegs[0].push(disk);
  }

  const moves = [];
  hanoiMoves(n, 0, 1, 2, moves);

  data.hanoi = pegs;
  render();

  runBtn.disabled = true;
  busy = true;

  try {
    for (let i = 0; i < moves.length; i++) {
      const [from, to] = moves[i];
      const disk = pegs[from].pop();

      if (disk === undefined) {
        throw new Error("Invalid Hanoi move.");
      }

      if (pegs[to].length &&
          pegs[to][pegs[to].length - 1] < disk) {
        throw new Error("Invalid disk movement.");
      }

      pegs[to].push(disk);
      render();

      setMessage(
        "Move " + (i + 1) + " of " + moves.length +
        ": Move disk " + disk + " from " +
        ["A", "B", "C"][from] + " to " +
        ["A", "B", "C"][to] + ".",
        "success"
      );

      await delay(500);
    }

    setMessage("Solved! All disks moved to destination peg C.", "success");
  } finally {
    busy = false;
    runBtn.disabled = false;
  }
}

/* =========================================
   RUN OPERATION
========================================= */

runBtn.addEventListener("click", async () => {
  if (busy) return;

  const operation = operationSelect.value;

  try {
    if (current === "hanoi") {
      await solveHanoi();
      return;
    }

    let result;

    if (current === "stack") {
      result = runStack(operation);
    } else if (current === "queue") {
      result = runQueue(operation);
    } else if (["singly", "doubly", "circular"].includes(current)) {
      result = runList(operation);
    } else if (current === "hash") {
      result = runHash(operation);
    } else if (current === "sparse") {
      result = runSparse(operation);
    } else {
      result = runTree(operation);
    }

    render();
    setMessage(result, "success");

  } catch (error) {
    setMessage(error.message, "error");
  }
});

/* =========================================
   RESET
========================================= */

$("resetBtn").addEventListener("click", () => {
  if (busy) return;

  switch (current) {
    case "stack":
      data.stack = [];
      break;
    case "queue":
      data.queue = [];
      break;
    case "singly":
    case "doubly":
    case "circular":
      data[current] = [];
      break;
    case "hash":
      data.hash = Array.from({ length: 7 }, () => []);
      break;
    case "sparse":
      data.sparse.clear();
      break;
    case "binary":
    case "bst":
    case "avl":
      data[current] = null;
      break;
    case "hanoi":
      data.hanoi = [];
      break;
  }

  render();
  setMessage("Structure has been reset.", "success");
});

/* =========================================
   VISUALIZATION RENDERING
========================================= */

function render() {
  switch (current) {
    case "stack":
      renderStack();
      break;
    case "queue":
      renderQueue();
      break;
    case "singly":
    case "doubly":
    case "circular":
      renderList();
      break;
    case "hash":
      renderHash();
      break;
    case "sparse":
      renderSparse();
      break;
    case "hanoi":
      renderHanoi();
      break;
    case "binary":
    case "bst":
    case "avl":
      renderTree();
      break;
  }
}

function renderStack() {
  const stack = data.stack;

  if (!stack.length) {
    visualization.innerHTML = emptyState();
    return;
  }

  visualization.innerHTML = `
    <div>
      <p class="structure-label">TOP ↓</p>
      <div class="stack-visual">
        ${stack.map((value) =>
          `<div class="stack-cell">${escapeHTML(value)}</div>`
        ).join("")}
      </div>
      <p class="structure-label">BOTTOM</p>
    </div>
  `;
}

function renderQueue() {
  const queue = data.queue;

  if (!queue.length) {
    visualization.innerHTML = emptyState();
    return;
  }

  visualization.innerHTML = `
    <div style="width:100%">
      <p class="structure-label">FRONT → REAR</p>
      <div class="queue-visual">
        ${queue.map((value, index) => `
          ${index ? '<span class="arrow">→</span>' : ""}
          <div class="queue-cell">${escapeHTML(value)}</div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderList() {
  const list = data[current];

  if (!list.length) {
    visualization.innerHTML = emptyState();
    return;
  }

  const nodes = list.map((value, index) => {
    const previous = current === "doubly" && index > 0
      ? '<span class="arrow">←</span>'
      : "";

    const next = current === "doubly"
      ? '<span class="arrow">↔</span>'
      : '<span class="arrow">→</span>';

    return `
      ${index ? previous : ""}
      <div class="list-node">
        <div class="list-cell">${escapeHTML(value)}</div>
        <span class="node-caption">Node ${index}</span>
      </div>
      ${index < list.length - 1 ? next : ""}
    `;
  }).join("");

  const ending = current === "circular"
    ? '<span class="arrow">↻ back to HEAD</span>'
    : current === "doubly"
      ? '<span class="arrow">← NULL</span>'
      : '<span class="arrow">→ NULL</span>';

  visualization.innerHTML = `
    <div style="width:100%">
      <p class="structure-label">HEAD</p>
      <div class="list-visual">${nodes}${ending}</div>
      <p class="structure-label">${current === "circular" ? "CIRCULAR CONNECTION" : "TAIL"}</p>
    </div>
  `;
}

function renderHash() {
  visualization.innerHTML = `
    <div class="hash-grid">
      ${data.hash.map((bucket, index) => `
        <div class="hash-bucket">
          <div class="hash-index">Bucket ${index}</div>
          <div class="hash-values">
            ${bucket.length
              ? bucket.map(escapeHTML).join(" → ")
              : "Empty"}
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderSparse() {
  let html = '<div><p class="structure-label">4 × 4 SPARSE MATRIX</p><div class="matrix">';

  for (let row = 1; row <= 4; row++) {
    for (let col = 1; col <= 4; col++) {
      const value = data.sparse.get(matrixKey(row, col)) ?? 0;
      html += `
        <div class="matrix-cell ${value !== 0 ? "nonzero" : ""}">
          ${value}
        </div>
      `;
    }
  }

  html += '</div></div>';
  visualization.innerHTML = html;
}

function renderTreeNode(node) {
  if (!node) {
    return '<div class="tree-empty"></div>';
  }

  const hasChildren = node.left || node.right;

  return `
    <div class="tree-node">
      <div class="tree-circle">${escapeHTML(node.value)}</div>
      ${hasChildren ? `
        <div class="tree-children">
          <div class="tree-child">${renderTreeNode(node.left)}</div>
          <div class="tree-child">${renderTreeNode(node.right)}</div>
        </div>
      ` : ""}
    </div>
  `;
}

function renderTree() {
  const root = data[current];

  if (!root) {
    visualization.innerHTML = emptyState();
    return;
  }

  visualization.innerHTML = `
    <div class="tree">
      ${renderTreeNode(root)}
    </div>
  `;
}

function renderHanoi() {
  const pegs = data.hanoi;

  if (!pegs.length) {
    visualization.innerHTML = emptyState();
    return;
  }

  visualization.innerHTML = `
    <div class="hanoi-container">
      ${pegs.map((peg, index) => `
        <div class="hanoi-peg">
          ${peg.slice().reverse().map((disk) => `
            <div class="hanoi-disk"
              style="width:${35 + disk * 16}px">
            </div>
          `).join("")}
          <span class="peg-label">PEG ${["A", "B", "C"][index]}</span>
        </div>
      `).join("")}
    </div>
  `;
}

/* =========================================
   INITIALIZE
========================================= */

updatePage();
