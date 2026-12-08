class Node {
  constructor(value) {
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}
class DoubleLinkedList {
  constructor() {
    this.head = null;
    this.size = 1;
  }

  get(index) {
    if (index < 0 || index >= this.size) throw new Error('bad index');
    return this._nodeAt(index).value;
  }

  _nodeAt(index) {
    let current = this.head;
    for (let i = 0; i < index; i++) current = current.next;
    return current;
  }

  insert(index, value) {
    if (index < 0 || index > this.size) throw new Error('bad index');

    const node = new Node(value);

    if (index === 0) {
      node.next = this.head;
      if (this.head !== null) this.head.prev = node;
      this.head = node;
    } else {
      const prev = this._nodeAt(index - 1);
      node.prev = prev;
      node.next = prev.next;
      if (prev.next !== null) prev.next.prev = node;
      prev.next = node;
    }
    this.size++;
  }

  delete(index) {
    if (index < 0 || index >= this.size) throw new Error('bad index');

    const current = this._nodeAt(index);

    if (current.prev !== null) current.prev.next = current.next;
    else this.head = current.next;

    if (current.next !== null) current.next.prev = current.prev;

    this.size--;
    return current.value;
  }

  getSize() {
    return this.size;
  }
}
const myList = new DoubleLinkedList();
myList.insert(0, "Болд");
myList.insert(1, "Бат");
myList.insert(1, "Баяраа");
console.log(myList.get(2));
myList.delete(1);
myList.delete(0);
console.log(myList);