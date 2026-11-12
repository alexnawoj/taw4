interface Movable<T> {
  move(value: T): void;
}

export class Point implements Movable<[number, number]> {
  xy: [number, number];

  constructor([x, y]: [number, number]) {
    this.xy = this.checkValidity([x, y]);
  }

  move([x, y]: [number, number]): void {
    this.xy = this.checkValidity([x, y]);
  }

  private checkValidity(xy: [number, number]): [number, number] {
    if (Number.isFinite(xy[0]) && Number.isFinite(xy[1]))
      return xy;
    else throw "Cords are not numbers";
  }
};

export class Rectangle implements Movable<[Point, Point, Point, Point]> {
  
  // assuming tuple contains points in order left to right, top to bottom
  points: [Point, Point, Point, Point];
  width: number;
  height: number;

  constructor(points: [Point, Point, Point, Point]) {
    this.points = points;

    // ad hoc: ts requires all fields to be assigned in constructor, however calcWH will do it shortly
    this.width = 0;
    this.height = 0;

    this.calcWH();
  }

  private calcWH(): void {
    const width = this.points[1].xy[0] - this.points[0].xy[0];
    const height = this.points[0].xy[1] - this.points[2].xy[1];

    if (width > 0 && height > 0) {
      this.width = width;
      this.height = height;
    }
    else throw "Negative width and/or height";
  }

  move(points: [Point, Point, Point, Point]): void {
    const oldPoints = this.points;
    this.points = points;

    try {
      this.calcWH();
    }

    catch (error) {
      this.points = oldPoints;
        throw error;
    }
}

  getArea(): number {
    return this.width * this.height;
  }

  getPerimeter(): number {
    return 2 * (this.width +  this.height);
  }

  rotate(angle: number): void {
    for (const point of this.points) {
      const [x, y] = point.xy;

      const newX = Math.cos(angle) * x - Math.sin(angle) * y;
      const newY = Math.sin(angle) * x + Math.cos(angle) * y;

      point.move([newX, newY]);
    }
  }

  scale(factor: number): void {
    for (const point of this.points) {
      const [x, y] = point.xy;

      const newX = x * factor;
      const newY = y * factor;

      point.move([newX, newY]);
    }
  }
};

export class Square extends Rectangle {

  constructor(points: [Point, Point, Point, Point]) {
    super(points)

    if(this.width !== this.height)
      throw "Dimensions are wrong for a square"
  }
};


const pointA = new Point([-2, 3]);
const pointB = new Point([3, 3]);
const pointC = new Point([-2, -4]);
const pointD = new Point([2, 2]);

// should throw an error
// const invalidPoint = new Point([Infinity, 2]);

pointD.move([3, -3]);
console.log(`Point D cords after move: x=${pointD.xy[0]} y=${pointD.xy[1]}`);

const rectangle = new Rectangle([pointA, pointB, pointC, pointD]);

const newPointD = new Point([3, -4]);
rectangle.move( [pointA, pointB, pointC, newPointD] );

console.log(`Rectangle's area = ${rectangle.getArea()}`); // should be 35
console.log(`Rectangle's perimeter = ${rectangle.getPerimeter()}`); // should be 24


// should throw an error
//const invalidRectangle = new Rectangle([new Point(3, 4), new Point(2,5)]);

const square = new Square([new Point([-2, 2]), new Point([2, 2]), new Point([-2, -2]), new Point([2, -2])]);
console.log(`Square's area = ${square.getArea()}`); // should be 16
console.log(`Square's perimeter = ${square.getPerimeter()}`); // should be 16

// should throw an error
// const invalidSquare = new Square([new Point([-2, 5]), new Point([2, 2]), new Point([-2, -2]), new Point([2, -2])]);