class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  addFirst(data) {
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
  }

  addLast(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
      return;
    }

    let current = this.head;
    while (current.next != null) {
      current = current.next;
    }

    current.next = newNode;
  }

  size() {
    let current = this.head;
    let count = 0;
    while (current.next != null) {
      current = current.next;
      count++;
    }

    return count;
  }

  print() {
    let current = this.head;

    while (current.next) {
      process.stdout.write(current.data + " -> ");
      current = current.next;
    }
    console.log(current.data);
  }

  addAtIndex(index, data) {
    if (index < 0 || index > this.size()) {
      console.error("Invalid index");
      return -1;
    }

    let newNode = new Node(data);

    if (index == 0) {
      newNode.next = this.head;
      this.head = newNode;
      return;
    }

    let current = this.head;
    let curIndex = 0;
    while (current.next && curIndex != index - 1) {
      curIndex++;
      current = current.next;
    }

    newNode.next = current.next;
    current.next = newNode;
  }
}

let ll = new LinkedList();
ll.addFirst(1);
ll.addFirst(2);
ll.addFirst(3);
ll.addLast(4);
ll.addLast(5);
ll.addLast(6);
ll.addFirst(7);
ll.addAtIndex(3, 10);
// ll.addAtIndex(0, 40);
ll.print();

console.log(ll.size());
