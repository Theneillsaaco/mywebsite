// Material 3 Expressive button: five sizes, two resting shapes (round / square),
// and a pressed shape. Pressing morphs the corners; a toggle button also swaps
// round <-> square when it becomes selected. Radii are CSS variables so the
// browser can spring between them.

export type ButtonVariant = 'filled' | 'tonal' | 'tertiary' | 'outlined' | 'outlined-on-primary' | 'text' | 'toggle';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ButtonShape = 'round' | 'square';

const sizes: Record<ButtonSize, { box: string; pad: string; textPad: string }> = {
    xs: { box: 'h-8 gap-1 text-sm [--r-round:16px] [--r-square:12px] [--r-press:8px]', pad: 'px-3', textPad: 'px-2' },
    sm: { box: 'h-10 gap-2 text-sm [--r-round:20px] [--r-square:12px] [--r-press:8px]', pad: 'px-6', textPad: 'px-3' },
    md: { box: 'h-14 gap-2 text-base [--r-round:28px] [--r-square:16px] [--r-press:12px]', pad: 'px-7', textPad: 'px-4' },
    lg: { box: 'h-24 gap-3 text-2xl [--r-round:48px] [--r-square:28px] [--r-press:16px]', pad: 'px-12', textPad: 'px-8' },
    xl: { box: 'h-34 gap-4 text-[2rem] [--r-round:68px] [--r-square:28px] [--r-press:20px]', pad: 'px-16', textPad: 'px-10' },
};

const variants: Record<ButtonVariant, string> = {
    filled: 'bg-primary text-on-primary hover:shadow-elev-1',
    tonal: 'bg-secondary-container text-on-secondary-container hover:shadow-elev-1',
    tertiary: 'bg-tertiary-container text-on-tertiary-container hover:shadow-elev-1',
    outlined: 'border-outline! text-primary',
    'outlined-on-primary': 'border-on-primary/50! text-on-primary',
    text: 'text-primary',
    toggle: 'bg-surface-container-high text-on-surface-variant aria-pressed:bg-primary aria-pressed:text-on-primary',
};

interface Options {
    variant?: ButtonVariant;
    size?: ButtonSize;
    shape?: ButtonShape;
}

export function buttonClasses({ variant = 'filled', size = 'sm', shape = 'round' }: Options = {}): string[] {
    const s = sizes[size];
    const toggle = variant === 'toggle';

    return [
        'group/btn motion-shape inline-flex cursor-pointer items-center justify-center border border-transparent font-medium tracking-[0.01em] no-underline',
        'rounded-(--r) active:rounded-(--r-press)',
        shape === 'square' ? '[--r:var(--r-square)]' : '[--r:var(--r-round)]',
        // A toggle swaps to the opposite shape when selected.
        toggle && (shape === 'square' ? 'aria-pressed:[--r:var(--r-round)]' : 'aria-pressed:[--r:var(--r-square)]'),
        s.box,
        variant === 'text' ? s.textPad : s.pad,
        size === 'sm' || size === 'md' ? 'has-[>.icon:first-child]:ps-4 has-[>.icon.trailing]:pe-4' : '',
        variants[variant],
    ].filter(Boolean) as string[];
}
