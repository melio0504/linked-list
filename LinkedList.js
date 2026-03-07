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
      this.tail = newNode;
    } else {
      this.tail.nextNode = newNode;
      this.tail = newNode;
    }

    this._size++;
  }

  prepend(value) {
    const newNode = new Node(value);

    newNode.nextNode = this.head;

    this.head = newNode;

    if (!this.tail) {
      this.tail = newNode;
    }

    this._size++;
  }

  size() {
    return this._size;
  }

  getHead() {
    return this.head;
  }

  getTail() {
    return this.tail;
  }

  at(index) {
    if (index < 0 || index >= this._size) return null;

    let current = this.head;
    let i = 0;

    while (i < index) {
      current = current.nextNode;
      i++;
    }

    return current;
  }

  pop() {
    if (!this.head) return null;

    if (this._size === 1) {
      const removed = this.head;
      this.head = null;
      this.tail = null;
      this._size--;

      return removed;
    }

    let current = this.head;

    while (current.nextNode !== this.tail) {
      current = current.nextNode;
    }

    const removed = this.tail;
    current.nextNode = null;
    this.tail = current;

    this._size--;

    return removed;
  }

  contains(value) {
    let current = this.head;

    while (current) {
      if (current.value === value) { return true; }

      current = current.nextNode;
    }

    return false;
  }

  findIndex(value) {
    let current = this.head;
    let index = 0;

    while (current) {
      if (current.value === value) { return index; }

      current = current.nextNode;
      index++;
    }

    return -1;
  }

  toString() {
    let current = this.head;
    let string = '';

    while (current) {
      string += `| ${current.value}  | -> `;
      current = current.nextNode;
    }

    string += 'null';

    return string;
  }

  insertAt(index, ...value) {
    if (index < 0 || index > this._size) return;

    for (let i = 0; i < value.length; i++) {
      const newNode = new Node(value[i]);

      if (index === 0) {
        newNode.nextNode = this.head;
        this.head = newNode;

        if (!this.tail) this.tail = newNode;
      } else {
        const prev = this.at(index - 1);

        newNode.nextNode = prev.nextNode;
        prev.nextNode = newNode;

        if (prev === this.tail) {
          this.tail = newNode;
        }
      }

      this._size++;
      index++;
    }
  }

  removeAt(index) {
    if (index < 0 || index >= this._size) return null;

    if (index === 0) {
      const removed = this.head;
      this.head = this.head.nextNode;

      if (this._size === 1) {
        this.tail = null;
      }

      this._size--;

      return removed;
    }

    const prev = this.at(index - 1);
    const removed = prev.nextNode;

    prev.nextNode = removed.nextNode;

    if (removed === this.tail) {
      this.tail = prev;
    }

    this._size--;

    return removed;
  }
}

export default LinkedList;
