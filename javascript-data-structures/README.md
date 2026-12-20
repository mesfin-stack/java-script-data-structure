# js-data-structures-lib

A small, dependency-free JavaScript library that implements three fundamental data structures: **Stack**, **Queue** and **Singly Linked List**.

## Features

- `Stack` (LIFO), `Queue` (FIFO, O(1) dequeue) and `LinkedList` (singly linked, with a separate `Node` class)
- Object-oriented design with private internal state
- Zero dependencies, ES Modules
- Works in any Node.js project

## Installation

From the public npm registry (if published):

```bash
npm install js-data-structures-lib
```

From GitHub or a local copy:

```bash
npm install github:<your-username>/javascript-data-structures
# or
npm install ../path/to/javascript-data-structures
```

## Import

The package uses ES Modules, so your project needs `"type": "module"` in its `package.json` (or use `.mjs` files).

```js
import { Stack, Queue, LinkedList } from 'js-data-structures-lib';
```

## Usage

### Stack

```js
const stack = new Stack();
stack.push(1);
stack.push(2);
stack.peek();    // 2
stack.pop();     // 2
stack.size();    // 1
stack.isEmpty(); // false
stack.clear();
```

### Queue

```js
const queue = new Queue();
queue.enqueue('a');
queue.enqueue('b');
queue.front();   // 'a'
queue.rear();    // 'b'
queue.dequeue(); // 'a'
queue.size();    // 1
queue.clear();
```

### Linked List

```js
const list = new LinkedList();
list.append(2);
list.prepend(1);
list.insertAt(1, 99);  // [1, 99, 2]
list.find(99);         // 1
list.get(2);           // 2
list.remove(99);       // true
list.removeAt(0);      // 1
list.toArray();        // [2]
list.clear();
```

## Methods

### Stack

| Method | Description |
|---|---|
| `push(value)` | Adds an element to the top. |
| `pop()` | Removes and returns the top element (`undefined` if empty). |
| `peek()` | Returns the top element without removing it. |
| `isEmpty()` | `true` if the stack has no elements. |
| `size()` | Number of elements. |
| `clear()` | Removes all elements. |

### Queue

| Method | Description |
|---|---|
| `enqueue(value)` | Adds an element to the end. |
| `dequeue()` | Removes and returns the first element (`undefined` if empty). |
| `front()` | Returns the first element without removing it. |
| `rear()` | Returns the last element. |
| `isEmpty()` | `true` if the queue has no elements. |
| `size()` | Number of elements. |
| `clear()` | Removes all elements. |

### LinkedList (indexes are zero-based)

| Method | Description |
|---|---|
| `append(value)` | Adds an element to the end. |
| `prepend(value)` | Adds an element to the beginning. |
| `insertAt(index, value)` | Inserts at a position (0 to size). Throws `RangeError` if invalid. |
| `remove(value)` | Removes the first matching element; returns `true`/`false`. |
| `removeAt(index)` | Removes and returns the element at the position. Throws `RangeError` if invalid. |
| `find(value)` | Returns the index of the first match, or `-1`. |
| `get(index)` | Returns the element at the position, or `undefined`. |
| `size()` | Number of nodes. |
| `isEmpty()` | `true` if the list has no nodes. |
| `clear()` | Removes all nodes. |
| `toArray()` | Returns the elements as an array. |

## Basic usage / running the examples

```bash
git clone https://github.com/<your-username>/javascript-data-structures.git
cd javascript-data-structures
npm run example
```

See `examples/usage.js` and `docs/architecture.md` for more.

## License

MIT, see the [LICENSE](LICENSE) file.
