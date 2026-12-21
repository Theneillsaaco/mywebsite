import type { APIRoute } from 'astro';
import { logoBadge } from '../lib/logo';
import { seedColor } from '../data/theme';

export const GET: APIRoute = () =>
    new Response(logoBadge(seedColor), { headers: { 'Content-Type': 'image/svg+xml' } });
