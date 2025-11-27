'use strict';

class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  move(x, y) {
    this.x += x;
    this.y += y;
  }

  clone() {
    return new Point(this.x, this.y);
  }

  toString() {
    return `(${this.x}, ${this.y})`;
  }
}

// Usage

const p1 = new Point(10, 20);
console.log('Initial:', p1.toString());

const p2 = p1;
p2.move(5, 5);
console.log('After p2.move(5, 5):');
console.log('p1:', p1.toString());
console.log('p2:', p2.toString());
