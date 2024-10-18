type Point = {
  x: number;
  y: number;
};

type Circle = {
  type: 'circle';
  center: Point;
  radius: number;
};

type Square = {
  type: 'square';
  topLeft: Point;
  length: number;
};

type Rectangle = {
  type: 'rectangle';
  topLeft: Point;
  width: number;
  height: number;
};

type Shape = Circle | Square | Rectangle;

function drawCircle(context: CanvasRenderingContext2D, circle: Circle) {
  context.beginPath();
  context.arc(circle.center.x, circle.center.y, circle.radius, 0, 2 * Math.PI);
  context.stroke();
}

function drawSquare(context: CanvasRenderingContext2D, square: Square) {
  context.beginPath();
  context.rect(square.topLeft.x, square.topLeft.y, square.length, square.length);
  context.stroke();
}

function drawRectangle(context: CanvasRenderingContext2D, rectangle: Rectangle) {
  context.beginPath();
  context.rect(rectangle.topLeft.x, rectangle.topLeft.y, rectangle.width, rectangle.height);
  context.stroke();
}

function drawShape(context: CanvasRenderingContext2D, shape: Shape) {
  switch (shape.type) {
    case 'circle':
      drawCircle(context, shape);
      break;
    case 'square':
      drawSquare(context, shape);
      break;
    case 'rectangle':
      drawRectangle(context, shape);
      break;
    default:
      console.error('Unknowsn shape!');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('drawBtn').addEventListener('click', () => {
    const jsonInput = (document.getElementById('textarea') as HTMLTextAreaElement).value;
    const canvas = document.getElementById('canvas') as HTMLCanvasElement;
    const context = canvas.getContext('2d');

    if (context) {
      try {
        const shape: Shape = JSON.parse(jsonInput);
        context.clearRect(0, 0, canvas.width, canvas.height);
        drawShape(context, shape);
      } catch (error) {
        console.error('Error in parsing JSON data', error);
      }
    }
  });
});
