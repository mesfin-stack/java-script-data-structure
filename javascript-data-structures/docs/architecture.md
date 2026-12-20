# Architecture

## Overview

The library is a modular ES Module package. Each data structure lives in its own file and its own class. A central `src/index.js` re-exports all of them, so users import everything from one place.

## Directory and file responsibilities

| Path | Responsibility |
|---|---|
| `src/stack/Stack.js` | `Stack` class (LIFO). |
| `src/queue/Queue.js` | `Queue` class (FIFO). |
| `src/linked-list/Node.js` | `Node` class: one value and a `next` reference. |
| `src/linked-list/LinkedList.js` | `LinkedList` class, built from `Node` objects. |
| `src/index.js` | Central entry point; re-exports the three classes. |
| `examples/usage.js` | Runnable demo of every operation. |
| `docs/architecture.md` | This document. |
| `package.json` | Package name, version, entry point (`main`/`exports`), scripts, `files` list. |
| `README.md` | User documentation. |
| `LICENSE` | MIT license. |
| `.gitignore` | Excludes `node_modules`, logs, `.tgz` packages. |

## How the data structures are implemented

- **Stack**: a private array (`#items`). `push`/`pop` work on the end of the array, both O(1).
- **Queue**: a private object plus `#head` and `#tail` indexes. `enqueue` writes at `#tail`; `dequeue` reads at `#head` and advances it. This keeps `dequeue` O(1), unlike `Array.shift()` which is O(n). `size = tail - head`.
- **LinkedList**: private `#head`, `#tail` and `#length`. Each element is a `Node` (`value`, `next`). Keeping a tail pointer makes `append` O(1); `prepend` is O(1); `insertAt`, `removeAt`, `find`, `get` are O(n). Private helpers `#nodeAt` and `#assertIndex` avoid duplicated traversal and validation code.

## Purpose of `src/index.js`

It is the single public entry point. `package.json` points `main` and `exports` to it, so `import { Stack, Queue, LinkedList } from 'js-data-structures-lib'` works. Internal file locations can change without breaking users.

## Public interface

Only `Stack`, `Queue` and `LinkedList` are exported. `Node` is an internal detail and the internal state of each class is private (`#` fields), so users can only change data through the documented methods.

## Design decisions

1. **ES Modules** (`"type": "module"`) to match the required `import { ... } from` syntax.
2. **Private fields** for encapsulation: each class manages its own data.
3. **Empty/invalid access**: `pop`, `peek`, `dequeue`, `front`, `rear` return `undefined` on empty structures; `LinkedList.get` returns `undefined` for a bad index; `insertAt`/`removeAt` throw `RangeError` because they cannot do their job.
4. **`find` returns an index** (`-1` if missing), which pairs naturally with `get`, `removeAt` and `insertAt`.
5. **No dependencies** and no built-in data-structure libraries: everything is written from scratch.
