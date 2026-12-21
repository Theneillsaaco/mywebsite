// Social preview image (1200x630), rebuilt on every build from profile.ts and theme.ts.
import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import opentype from 'opentype.js';
import sharp from 'sharp';
import { profile } from '../data/profile';
import { seedColor, paletteScheme } from '../data/theme';
import { logoBadge } from '../lib/logo';
import { themeColors } from '../lib/theme';

// Text is drawn as paths, so the build machine doesn't need the font installed.
async function loadFont(weight: 400 | 500 | 700) {
    const file = await readFile(
        join(process.cwd(), `node_modules/@fontsource/google-sans/files/google-sans-latin-${weight}-normal.woff`),
    );
    return opentype.parse(new Uint8Array(file).buffer);
}

// Long strings shrink to fit instead of running off the image.
function text(font: opentype.Font, value: string, y: number, size: number, fill: string, maxWidth = 1020) {
    const fitted = Math.min(size, (size * maxWidth) / font.getAdvanceWidth(value, size));
    return `<path fill="${fill}" d="${font.getPath(value, 90, y, fitted).toPathData(2)}"/>`;
}

export const GET: APIRoute = async () => {
    const [regular, medium, bold] = await Promise.all([loadFont(400), loadFont(500), loadFont(700)]);
    const color = themeColors(seedColor, paletteScheme);
    const focus = profile.facts.find((f) => f.label === 'Focus')?.value;
    const details = [focus, profile.location].filter(Boolean).join('  ·  ');
    const logo = logoBadge(seedColor).replace('<svg ', '<svg x="90" y="90" width="96" height="96" ');

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
        <rect width="1200" height="630" fill="${color.surface}"/>
        <circle cx="1080" cy="120" r="260" fill="${color.primaryContainer}"/>
        <circle cx="1030" cy="490" r="100" fill="${color.tertiaryContainer}"/>
        ${logo}
        ${text(bold, `Hi, I'm ${profile.name}.`, 340, 116, color.onSurface, 760)}
        ${text(medium, profile.role, 436, 38, color.primary, 840)}
        ${text(regular, details, 492, 30, color.onSurfaceVariant, 840)}
    </svg>`;

    const png = await sharp(Buffer.from(svg)).png().toBuffer();

    return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
