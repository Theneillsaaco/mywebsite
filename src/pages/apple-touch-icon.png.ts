import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { logoBadge } from '../lib/logo';
import { seedColor } from '../data/theme';

export const GET: APIRoute = async () => {
    // Square corners: iOS rounds them itself. 270 dpi renders the 48px SVG above 180px.
    const png = await sharp(Buffer.from(logoBadge(seedColor, 0)), { density: 270 })
        .resize(180, 180)
        .png()
        .toBuffer();

    return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
