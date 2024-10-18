type Point = {
  x: number;
  y: number;
};

type Circle = {
  center: Point;
  radius: number;
};

type Square = {
  topLeft: Point;
  length: number;
};

type Rectangle = {
  topLeft: Point;
  width: number;
  height: number;
};

type Shape = Circle | Square | Rectangle;
