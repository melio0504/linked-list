import Node from "./Node.js";

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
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

    this.size++;
  }

  prepend(value) {

  }

  size() {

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
