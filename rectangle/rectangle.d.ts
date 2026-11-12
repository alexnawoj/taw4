interface Movable<T> {
    move(value: T): void;
}
export declare class Point implements Movable<[number, number]> {
    xy: [number, number];
    constructor([x, y]: [number, number]);
    move([x, y]: [number, number]): void;
    private checkValidity;
}
export declare class Rectangle implements Movable<[Point, Point, Point, Point]> {
    points: [Point, Point, Point, Point];
    width: number;
    height: number;
    constructor(points: [Point, Point, Point, Point]);
    private calcWH;
    move(points: [Point, Point, Point, Point]): void;
    getArea(): number;
    getPerimeter(): number;
    rotate(angle: number): void;
    scale(factor: number): void;
}
export declare class Square extends Rectangle {
    constructor(points: [Point, Point, Point, Point]);
}
export {};
//# sourceMappingURL=rectangle.d.ts.map