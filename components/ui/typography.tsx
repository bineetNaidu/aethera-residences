// components/ui/typography.tsx
import React from 'react';

type TypographyVariant =
    | 'display'
    | 'h1'
    | 'h2'
    | 'h3'
    | 'body-large'
    | 'body'
    | 'caption'
    | 'mono';

type TypographyElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';

interface TypographyProps {
    variant: TypographyVariant;
    as?: TypographyElement;
    children: React.ReactNode;
    className?: string;
}

const variantStyles: Record<TypographyVariant, string> = {
    display: 'font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter uppercase leading-[0.85]',
    h1: 'font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight uppercase leading-none',
    h2: 'font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight uppercase leading-tight',
    h3: 'font-sans text-lg sm:text-2xl md:text-3xl font-semibold tracking-wide uppercase',
    'body-large': 'font-sans text-base sm:text-lg md:text-xl font-normal text-aethera-platinum/90 leading-relaxed',
    body: 'font-sans text-sm sm:text-base font-normal text-aethera-gray-400 leading-relaxed',
    caption: 'font-sans text-xs tracking-widest font-medium uppercase text-aethera-gray-400/70',
    mono: 'font-mono text-xs tracking-widest uppercase font-medium text-aethera-gold',
};

const standardElementMap: Record<TypographyVariant, TypographyElement> = {
    display: 'h1',
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    'body-large': 'p',
    body: 'p',
    caption: 'span',
    mono: 'span',
};

export function Typography({ variant, as, children, className = '' }: TypographyProps) {
    const Component = as || standardElementMap[variant];
    const atomicStyles = variantStyles[variant];

    // Pure modern template logic omitting external helper abstractions
    const computedClasses = `${atomicStyles} ${className}`.trim();

    return <Component className={computedClasses}>{children}</Component>;
}