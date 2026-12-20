import { Node } from './Node.js';

/** Singly linked list. Indexes are zero-based. */
export class LinkedList {
  #head = null;
  #tail = null;
  #length = 0;

  /** Adds an element to the end. */
  append(value) {
    const node = new Node(value);
    if (this.#tail === null) {
      this.#head = node;
    } else {
      this.#tail.next = node;
    }
    this.#tail = node;
    this.#length++;
  }

  /** Adds an element to the beginning. */
  prepend(value) {
    const node = new Node(value, this.#head);
    this.#head = node;
    if (this.#tail === null) this.#tail = node;
    this.#length++;
  }

  /** Inserts an element at a position (0..size). Throws RangeError if invalid. */
  insertAt(index, value) {
    if (!Number.isInteger(index) || index < 0 || index > this.#length) {
      throw new RangeError(`Index ${index} is out of range`);
    }
    if (index === 0) return this.prepend(value);
    if (index === this.#length) return this.append(value);

    const previous = this.#nodeAt(index - 1);
    previous.next = new Node(value, previous.next);
    this.#length++;
  }

  /** Removes the first matching element. Returns true if removed, else false. */
  remove(value) {
    const index = this.find(value);
    if (index === -1) return false;
    this.removeAt(index);
    return true;
  }

  /** Removes and returns the element at a position. Throws RangeError if invalid. */
  removeAt(index) {
    this.#assertIndex(index);
    let removed;
    if (index === 0) {
      removed = this.#head;
      this.#head = removed.next;
      if (this.#head === null) this.#tail = null;
    } else {
      const previous = this.#nodeAt(index - 1);
      removed = previous.next;
      previous.next = removed.next;
      if (removed === this.#tail) this.#tail = previous;
    }
    this.#length--;
    return removed.value;
  }

  /** Returns the index of the first matching element, or -1 if not found. */
  find(value) {
    let current = this.#head;
    let index = 0;
    while (current !== null) {
      if (current.value === value) return index;
      current = current.next;
      index++;
    }
    return -1;
  }

  /** Returns the element at a position (undefined if out of range). */
  get(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.#length) {
      return undefined;
    }
    return this.#nodeAt(index).value;
  }

  /** Returns the number of nodes. */
  size() {
    return this.#length;
  }

  /** Checks whether the list is empty. */
  isEmpty() {
    return this.#length === 0;
  }

  /** Removes all nodes. */
  clear() {
    this.#head = null;
    this.#tail = null;
    this.#length = 0;
  }

  /** Returns the elements as a JavaScript array. */
  toArray() {
    const result = [];
    let current = this.#head;
    while (current !== null) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }

  // ---- private helpers (avoid duplicated traversal/validation code) ----
  #assertIndex(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.#length) {
      throw new RangeError(`Index ${index} is out of range`);
    }
  }

  #nodeAt(index) {
    let current = this.#head;
    for (let i = 0; i < index; i++) current = current.next;
    return current;
  }
}
