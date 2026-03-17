// FIFO
class Queue {
  constructor(max) {
    this.q = [];
    this.max = max;
  }

  enqueue(e) {
    if (this.size() == this.max) {
      return "Overflow";
    }
    return this.q.push(e);
  }

  dequeue() {
    if (this.isEmpty()) return "Underflow";
    return this.q.shift();
  }

  peek() {
    return this.q[0];
  }

  isEmpty() {
    return this.q.length == 0;
  }

  size() {
    return this.q.length;
  }

  print() {
    console.log(this.q);
  }
}

// Wrapper to add logging to all prototype methods
function addLogging(ClassRef) {
  const methods = Object.getOwnPropertyNames(ClassRef.prototype);
  console.log({ methods });

  methods.forEach((method) => {
    // if (method === "constructor") return;

    const original = ClassRef.prototype[method];

    ClassRef.prototype[method] = function (...args) {
      console.log(`Queue.${method} called with:`, args);

      const result = original.apply(this, args);

      console.log(`Queue.${method} result:`, result);
      console.log(`Current queue:`, this.q);

      return result;
    };
  });
}

addLogging(Queue);

try {
  let q = new Queue(2);
  q.enqueue(1);
  q.enqueue(2);
  q.enqueue(3);
  q.dequeue();
  q.enqueue(4);
  q.enqueue(5);
  q.dequeue();
  q.enqueue(6);
  console.log(q.peek());
  q.print();
} catch (err) {
  console.log("Queue operations error:", err);
}
