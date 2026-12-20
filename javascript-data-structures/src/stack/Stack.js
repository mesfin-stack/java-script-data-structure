/**
 * Stack: Last In, First Out (LIFO).
 * The top of the stack is the end of the internal array.
 */
export class Stack {
  #items = [];

  /** Adds an element to the top of the stack. */
  push(value) {
    this.#items.push(value);
  }

  /** Removes and returns the top element (undefined if empty). */
  pop() {
    return this.#items.pop();
  }

  /** Returns the top element without removing it (undefined if empty). */
  peek() {
    return this.#items[this.#items.length - 1];
  }

  /** Checks whether the stack is empty. */
  isEmpty() {
    return this.#items.length === 0;
  }

  /** Returns the number of elements. */
  size() {
    return this.#items.length;
  }

  /** Removes all elements. */
  clear() {
    this.#items = [];
  }
}
