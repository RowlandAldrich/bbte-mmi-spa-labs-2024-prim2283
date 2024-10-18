function drawCircle(context, circle) {
    context.beginPath();
    context.arc(circle.center.x, circle.center.y, circle.radius, 0, 2 * Math.PI);
    context.stroke();
}
function drawSquare(context, square) {
    context.beginPath();
    context.rect(square.topLeft.x, square.topLeft.y, square.length, square.length);
    context.stroke();
}
function drawRectangle(context, rectangle) {
    context.beginPath();
    context.rect(rectangle.topLeft.x, rectangle.topLeft.y, rectangle.width, rectangle.height);
    context.stroke();
}
function drawShape(context, shape) {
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
document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('drawBtn').addEventListener('click', function () {
        var jsonInput = document.getElementById('textarea').value;
        var canvas = document.getElementById('canvas');
        var context = canvas.getContext('2d');
        if (context) {
            try {
                var shape = JSON.parse(jsonInput);
                context.clearRect(0, 0, canvas.width, canvas.height);
                drawShape(context, shape);
            }
            catch (error) {
                console.error('Error in parsing JSON data', error);
            }
        }
    });
});
