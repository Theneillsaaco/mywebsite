// src/lib/theme.ts
// Build-time Material 3 theme generator. Runs during `astro build`; ships zero JS.
import {
    Hct,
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

export function buildThemeCss(seedHex: string, contrast = 0): string {
    const source = Hct.fromInt(argbFromHex(seedHex));
    const light = declarations(new SchemeTonalSpot(source, false, contrast));
    const dark = declarations(new SchemeTonalSpot(source, true, contrast));
   
    return [
        `:root{color-scheme:light dark;${light}}`,
        `@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){${dark}}}`,
        `:root[data-theme="light"]{color-scheme:light;${light}}`,
        `:root[data-theme="dark"]{color-scheme:dark;${dark}}`,
    ].join('');
}
