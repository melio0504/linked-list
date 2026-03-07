import Node from "./Node.js";

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this._size = 0;
  }

  append(value) {
    const newNode = new Node(value);

    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;

      while (current.nextNode) {
        current = current.nextNode;
      }

      current.nextNode = newNode;
    }

    this._size++;
  }

  prepend(value) {

  }

  size() {
    return this._size;
  }

  head() {

  }

  tail() {

  }

  at(index) {

  }

  pop() {

  }

  contains(value) {

  }

  findIndex(value) {

  }

  toString() {

  }

  insertAt(index, ...value) {

  }

  removeAt(index) {

  }
}

export default LinkedList;
