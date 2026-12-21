// The logo, defined once. Used by <Logo />, the favicon, the Apple icon and the social image.
export const logoViewBox = '0 0 48 48';

export const logoShapes =
    '<circle cx="24" cy="11" r="5.5"/><rect x="18.5" y="20" width="11" height="20" rx="5.5"/>';

/** The logo on a rounded tile, as used for app icons. */
export const logoBadge = (background: string, radius = 14, foreground = '#ffffff') =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${logoViewBox}">` +
    `<rect width="48" height="48" rx="${radius}" fill="${background}"/>` +
    // Scaled down a little so the mark has some margin inside the tile.
    `<g fill="${foreground}" transform="translate(4.32 3.93) scale(0.82)">${logoShapes}</g></svg>`;
