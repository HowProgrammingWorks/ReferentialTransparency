'use strict';

class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  async move(dx, dy) {
    await new Promise((resolve) => setTimeout(resolve, 10));
    const x = this.x + dx;
    await new Promise((resolve) => setTimeout(resolve, 10));
    const y = this.y + dy;
    await new Promise((resolve) => setTimeout(resolve, 10));
    return new Point(x, y);
  }

  clone() {
    return new Point(this.x, this.y);
  }

  toString() {
    return `(${this.x}, ${this.y})`;
  }
}

// Usage

const sharedPoint = new Point(0, 0);
console.log('Initial state:', sharedPoint.toString());

const moveAsync1 = async (point) => {
  console.log('Starting move(10, 10)');
  const movedPoint = await point.move(10, 10);
  console.log('Completed move(10, 10)');
  return movedPoint;
};

const moveAsync2 = async (point) => {
  console.log('Starting move(5, 5)');
  const movedPoint = await point.move(5, 5);
  console.log('Completed move(5, 5)');
  return movedPoint;
};

const readDuringRace = async (point) => {
  await new Promise((resolve) => setTimeout(resolve, 27));
  console.log(`Read state in the middle: ${point}`);
};

const race = async () => {
  const results = await Promise.all([
    moveAsync1(sharedPoint),
    moveAsync2(sharedPoint),
    readDuringRace(sharedPoint),
  ]);
  console.log(`Final state: ${results[0]} ${results[1]}`);
};

race();
