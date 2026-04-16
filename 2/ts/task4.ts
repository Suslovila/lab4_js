type Point = {
    x: number;
    y: number;
};

function distance(x1: number, y1: number, x2: number, y2: number): number;
function distance(p1: Point, p2: Point): number;

function distance(
    a: number | Point,
    b: number | Point,
    c?: number,
    d?: number
): number {
    let x1: number, y1: number, x2: number, y2: number;

    if (typeof a === 'object' && typeof b === 'object') {
        if ('x' in a && 'y' in a && 'x' in b && 'y' in b) {
            x1 = a.x;
            y1 = a.y;
            x2 = b.x;
            y2 = b.y;
        } else {
            throw new Error('Invalid arguments: points must have x and y properties');
        }
    } else if (
        typeof a === 'number' &&
        typeof b === 'number' &&
        typeof c === 'number' &&
        typeof d === 'number'
    ) {
        x1 = a;
        y1 = b;
        x2 = c;
        y2 = d;
    } else {
        throw new Error('Invalid arguments. Use either (x1, y1, x2, y2) or (p1, p2).');
    }

    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
}

console.log(distance(0, 0, 3, 4));
console.log(distance({ x: 0, y: 0 }, { x: 3, y: 4 }));