// src/lib/shapes.ts
// Material 3 Expressive shape library, as CSS clip-paths.
// Every shape has the same number of vertices, so the browser can morph any
// shape into any other with a plain `transition: clip-path` / keyframes.

const POINTS = 288;

type Radius = (theta: number) => number;

const TAU = Math.PI * 2;

// Scalloped / star shapes: `n` rounded bumps.
const lobes = (n: number, depth: number): Radius => (t) => 1 + depth * Math.cos(n * t);

// Regular polygon with softly rounded corners. `vertex` is the angle of the
// first corner; `soft` is how round the corners get (lower = rounder). Built
// as a smooth max of the polygon's edge distances, so it never has a sharp
// corner, which is what Material's rounded-polygon shapes look like.
const polygon_ = (n: number, soft: number, vertex = -Math.PI / 2): Radius => (t) => {
    const step = TAU / n;
    let sum = 0;
    for (let k = 0; k < n; k++) {
        const c = Math.cos(t - (vertex + step / 2 + k * step));
        if (c > 0) sum += Math.pow(c, soft);
    }
    return Math.pow(sum, -1 / soft);
};

const oval = (ratio: number): Radius => (t) =>
    ratio / Math.hypot(ratio * Math.cos(t), Math.sin(t));

const shapes = {
    circle: () => 1,
    squircle: polygon_(4, 5, -Math.PI / 4),
    square: polygon_(4, 9, -Math.PI / 4),
    diamond: polygon_(4, 6),
    triangle: polygon_(3, 6),
    pentagon: polygon_(5, 10),
    oval: oval(0.72),
    cookie6: lobes(6, 0.05),
    cookie: lobes(9, 0.06),
    sunny: lobes(8, 0.1),
    burst: lobes(12, 0.09),
    flower: lobes(5, 0.15),
    clover: lobes(4, 0.2),
} satisfies Record<string, Radius>;

export type ShapeName = keyof typeof shapes;

function polygon(radius: Radius): string {
    const raw = Array.from({ length: POINTS }, (_, i) => {
        const t = (i / POINTS) * Math.PI * 2 - Math.PI / 2;
        return [t, radius(t)] as const;
    });
    const max = Math.max(...raw.map(([, r]) => r));

    const pts = raw.map(([t, r]) => {
        const x = 50 + (50 * r * Math.cos(t)) / max;
        const y = 50 + (50 * r * Math.sin(t)) / max;
        return `${+x.toFixed(2)}% ${+y.toFixed(2)}%`;
    });

    return `polygon(${pts.join(',')})`;
}

/** `:root{--shape-cookie:polygon(...);...}` */
export function buildShapesCss(): string {
    const vars = (Object.keys(shapes) as ShapeName[])
        .map((name) => `--shape-${name}:${polygon(shapes[name])};`)
        .join('');

    return `:root{${vars}}`;
}
