/**
 * Queue: First In, First Out (FIFO).
 * Uses an object with head/tail indexes so dequeue is O(1)
 * (Array.shift() would be O(n)).
 */
export class Queue {
  #items = {};
  #head = 0; // index of the front element
  #tail = 0; // index where the next element will be added

  /** Adds an element to the end of the queue. */
  enqueue(value) {
    this.#items[this.#tail] = value;
    this.#tail++;
  }

  /** Removes and returns the first element (undefined if empty). */
  dequeue() {
    if (this.isEmpty()) return undefined;
    const value = this.#items[this.#head];
    delete this.#items[this.#head];
    this.#head++;
    return value;
  }

  /** Returns the first element without removing it (undefined if empty). */
  front() {
    return this.isEmpty() ? undefined : this.#items[this.#head];
  }

  /** Returns the last element (undefined if empty). */
  rear() {
    return this.isEmpty() ? undefined : this.#items[this.#tail - 1];
  }

  /** Checks whether the queue is empty. */
  isEmpty() {
    return this.size() === 0;
  }

  /** Returns the number of elements. */
  size() {
    return this.#tail - this.#head;
  }

  /** Removes all elements. */
  clear() {
    this.#items = {};
    this.#head = 0;
    this.#tail = 0;
  }
}
