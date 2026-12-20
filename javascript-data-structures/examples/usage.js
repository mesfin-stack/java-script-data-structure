import { Stack, Queue, LinkedList } from '../src/index.js';

console.log('===== STACK =====');
const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
console.log('peek:', stack.peek());       // 30
console.log('pop:', stack.pop());         // 30
console.log('size:', stack.size());       // 2
console.log('isEmpty:', stack.isEmpty()); // false
stack.clear();
console.log('after clear, size:', stack.size()); // 0

console.log('\n===== QUEUE =====');
const queue = new Queue();
queue.enqueue('A');
queue.enqueue('B');
queue.enqueue('C');
console.log('front:', queue.front());       // A
console.log('rear:', queue.rear());         // C
console.log('dequeue:', queue.dequeue());   // A
console.log('size:', queue.size());         // 2
queue.clear();
console.log('after clear, isEmpty:', queue.isEmpty()); // true

console.log('\n===== LINKED LIST =====');
const list = new LinkedList();
list.append(2);
list.append(3);
list.prepend(1);
list.insertAt(2, 99);
console.log('toArray:', list.toArray());       // [1, 2, 99, 3]
console.log('find(99):', list.find(99));       // 2
console.log('find(500):', list.find(500));     // -1
console.log('get(1):', list.get(1));           // 2
console.log('remove(99):', list.remove(99));   // true
console.log('removeAt(0):', list.removeAt(0)); // 1
console.log('toArray:', list.toArray());       // [2, 3]
console.log('size:', list.size());             // 2
list.clear();
console.log('after clear, isEmpty:', list.isEmpty()); // true
