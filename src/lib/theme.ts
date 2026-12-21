// src/lib/theme.ts
// Build-time Material 3 Expressive theme generator. Runs during `astro build`; ships zero JS.
import {
    Hct,
    SchemeExpressive,
    SchemeTonalSpot,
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

// 'tonal' is the original blue-ish palette built straight from the seed.
// 'expressive' is the playful variant: it puts its primary 240° around the hue
// wheel, so the source is rotated back to keep the seed as the brand hue.
const PRIMARY_FROM_SEED_ROTATION = 120;

export type PaletteScheme = 'tonal' | 'expressive';

function buildScheme(seedHex: string, scheme: PaletteScheme, dark: boolean, contrast = 0): DynamicScheme {
    const seed = Hct.fromInt(argbFromHex(seedHex));
    const expressive = scheme === 'expressive';
    const source = expressive
        ? Hct.from((seed.hue + PRIMARY_FROM_SEED_ROTATION) % 360, seed.chroma, seed.tone)
        : seed;
    const Scheme = expressive ? SchemeExpressive : SchemeTonalSpot;

    return new Scheme(source, dark, contrast);
}

/** Light palette as plain hex values, for images generated at build time. */
export function themeColors(seedHex: string, scheme: PaletteScheme = 'tonal') {
    const mdc = new MaterialDynamicColors();
    const built = buildScheme(seedHex, scheme, false);

    return Object.fromEntries(
        roles.map((role) => [role, hexFromArgb(mdc[role]().getArgb(built))]),
    ) as Record<(typeof roles)[number], string>;
}

export function buildThemeCss(seedHex: string, scheme: PaletteScheme = 'tonal', contrast = 0): string {
    const light = declarations(buildScheme(seedHex, scheme, false, contrast));
    const dark = declarations(buildScheme(seedHex, scheme, true, contrast));

    return [
        `:root{color-scheme:light dark;${light}}`,
        `@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){${dark}}}`,
        `:root[data-theme="light"]{color-scheme:light;${light}}`,
        `:root[data-theme="dark"]{color-scheme:dark;${dark}}`,
    ].join('');
}
