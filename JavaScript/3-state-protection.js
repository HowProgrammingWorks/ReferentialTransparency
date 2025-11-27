'use strict';

const { locks } = require('web-locks');

class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  async move(dx, dy) {
    await locks.request('point', async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      const x = this.x + dx;
      await new Promise((resolve) => setTimeout(resolve, 10));
      const y = this.y + dy;
      await new Promise((resolve) => setTimeout(resolve, 10));
      this.x = x;
      await new Promise((resolve) => setTimeout(resolve, 10));
      this.y = y;
      await new Promise((resolve) => setTimeout(resolve, 10));
    });
  }

  clone() {
    return new Point(this.x, this.y);
  }

  toString() {
    return `(${this.x}, ${this.y})`;
  }
}

const sharedPoint = new Point(0, 0);
console.log('Initial state:', sharedPoint.toString());

const moveAsync1 = async (point) => {
  console.log('Starting move(10, 10)');
  await point.move(10, 10);
  console.log('Completed move(10, 10)');
  return point;
};

const moveAsync2 = async (point) => {
  console.log('Starting move(5, 5)');
  await point.move(5, 5);
  console.log('Completed move(5, 5)');
  return point;
};

const readDuringRace = async (point) => {
  await new Promise((resolve) => setTimeout(resolve, 37));
  locks.request('point', async () => {
    console.log(`Read consistent state: (${point.x}, ${point.y})`);
  });
};

const race = async () => {
  await Promise.all([
    moveAsync1(sharedPoint),
    moveAsync2(sharedPoint),
    readDuringRace(sharedPoint),
  ]);
  console.log(`Final state: ${sharedPoint}`);
};

race();
