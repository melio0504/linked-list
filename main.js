import LinkedList from "./LinkedList.js";

const linkedList = new LinkedList();

// Inserting data
linkedList.append('append 1');
linkedList.append('append 2');

linkedList.prepend('prepend 1');
linkedList.prepend('prepend 2');

linkedList.append('append 3');
linkedList.append('append 4');
linkedList.append('append 5');

linkedList.prepend('prepend 3');
linkedList.prepend('prepend 4');

console.log('---------------------------------\n')

console.log('Initial Linked List:\n')
console.log(linkedList.toString(), '\n');

console.log('---------------------------------\n')

console.log('Head:\n')
console.log(linkedList.getHead(), '\n');

console.log('---------------------------------\n')

console.log('Tail:\n')
console.log(linkedList.getTail(), '\n');

console.log('---------------------------------\n')

console.log('Size:\n')
console.log(linkedList.size(), 'Nodes\n');

console.log('---------------------------------\n')

console.log('Node at index 2:\n')
console.log(linkedList.at(2), '\n');

console.log('---------------------------------\n')

console.log('Does the list contain "prepend 5"?\n')
console.log(linkedList.contains('prepend 5'), '\n');

console.log('---------------------------------\n')

console.log('Index of "append 4":\n')
console.log(linkedList.findIndex('append 4'), '\n');

console.log('---------------------------------\n')

console.log('Insert nodes at index 3:\n')
console.log('Inserting "insert 1" and "insert 2"\n')

linkedList.insertAt(3, 'insert 1', 'insert 2');

console.log('Linked List after insertAt:\n')
console.log(linkedList.toString(), '\n');

console.log('---------------------------------\n')

console.log('Remove node at index 4:\n')

const removedNode = linkedList.removeAt(4);

console.log('Removed Node:\n')
console.log(removedNode, '\n');

console.log('Linked List after removeAt:\n')
console.log(linkedList.toString(), '\n');

console.log('---------------------------------\n')

console.log('Pop last node:\n')

const poppedNode = linkedList.pop();

console.log('Popped Node:\n')
console.log(poppedNode, '\n');

console.log('Linked List after pop:\n')
console.log(linkedList.toString(), '\n');

console.log('---------------------------------\n')

console.log('Final Head:\n')
console.log(linkedList.getHead(), '\n');

console.log('---------------------------------\n')

console.log('Final Tail:\n')
console.log(linkedList.getTail(), '\n');

console.log('---------------------------------\n')

console.log('Final Size:\n')
console.log(linkedList.size(), 'Node/s\n');

console.log('---------------------------------\n')

console.log('yipeeeeeeeeeeeeeeeeeeee!')
