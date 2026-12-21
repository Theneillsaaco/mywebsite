// src/lib/shapes.ts
// Material 3 Expressive shape library, as CSS clip-paths.
// Every shape has the same number of vertices, so the browser can morph any
// shape into any other with a plain `transition: clip-path` / keyframes.

const POINTS = 96;

type Radius = (theta: number) => number;

const lobes = (n: number, depth: number): Radius => (t) => 1 + depth * Math.cos(n * t);
const squircle = (p: number): Radius => (t) =>
    Math.pow(Math.pow(Math.abs(Math.cos(t)), p) + Math.pow(Math.abs(Math.sin(t)), p), -1 / p);

const shapes = {
    circle: () => 1,
    squircle: squircle(4),
    cookie: lobes(9, 0.06),
    sunny: lobes(8, 0.1),
    burst: lobes(12, 0.09),
    flower: lobes(6, 0.17),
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
        return `${x.toFixed(2)}% ${y.toFixed(2)}%`;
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
