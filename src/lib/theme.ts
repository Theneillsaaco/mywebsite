// src/lib/theme.ts
// Build-time Material 3 Expressive theme generator. Runs during `astro build`; ships zero JS.
import {
    Hct,
    SchemeExpressive,
    MaterialDynamicColors,
    argbFromHex,
    hexFromArgb,
    type DynamicScheme,
} from '@material/material-color-utilities';

const roles = [
    'primary', 'onPrimary', 'primaryContainer', 'onPrimaryContainer',
    'secondary', 'onSecondary', 'secondaryContainer', 'onSecondaryContainer',
    'tertiary', 'onTertiary', 'tertiaryContainer', 'onTertiaryContainer',
    'error', 'onError', 'errorContainer', 'onErrorContainer',
    'background', 'onBackground',
    'surface', 'surfaceDim', 'surfaceBright',
    'surfaceContainerLowest', 'surfaceContainerLow', 'surfaceContainer',
    'surfaceContainerHigh', 'surfaceContainerHighest',
    'onSurface', 'surfaceVariant', 'onSurfaceVariant',
    'outline', 'outlineVariant',
    'inverseSurface', 'inverseOnSurface', 'inversePrimary',
    'shadow', 'scrim', 'surfaceTint',
] as const;

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());

function declarations(scheme: DynamicScheme): string {
    const mdc = new MaterialDynamicColors();

    return roles
        .map((role) => `--md-sys-color-${kebab(role)}:${hexFromArgb(mdc[role]().getArgb(scheme))};`)
        .join('');
}

// The Expressive variant puts its primary 240° around the hue wheel from the
// source color (that is what makes the palette feel playful). Rotating the
// source by the opposite amount keeps `seedColor` as the primary/brand hue.
// Set this to 0 to get the stock Expressive palette for that seed instead.
const PRIMARY_FROM_SEED_ROTATION = 120;

export function buildThemeCss(seedHex: string, contrast = 0): string {
    const seed = Hct.fromInt(argbFromHex(seedHex));
    const source = Hct.from((seed.hue + PRIMARY_FROM_SEED_ROTATION) % 360, seed.chroma, seed.tone);
    const light = declarations(new SchemeExpressive(source, false, contrast));
    const dark = declarations(new SchemeExpressive(source, true, contrast));

    return [
        `:root{color-scheme:light dark;${light}}`,
        `@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){${dark}}}`,
        `:root[data-theme="light"]{color-scheme:light;${light}}`,
        `:root[data-theme="dark"]{color-scheme:dark;${dark}}`,
    ].join('');
}
