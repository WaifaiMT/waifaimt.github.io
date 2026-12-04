// src/components/ui/Button.tsx
import { cn } from '@/lib/utils';
import type { ButtonProps } from '@/types';

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    className,
    children,
    ...props
}) => {
    return (
        <button
            className={cn(
                "inline-flex items-center justify-center font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:opacity-50 disabled:pointer-events-none relative overflow-hidden group",
                {
                    // Primary - Teal gradient with glow effect
                    'bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/25 hover:shadow-xl hover:shadow-teal-500/40 hover:scale-105 hover:from-teal-400 hover:to-teal-500 focus-visible:ring-teal-500 active:scale-95': variant === 'primary',

                    // Secondary - Teal border with fill on hover
                    'border-2 border-teal-500/50 text-teal-400 bg-transparent hover:bg-teal-500 hover:text-white hover:border-teal-500 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/25 focus-visible:ring-teal-500 active:scale-95 backdrop-blur-sm': variant === 'secondary',

                    // Ghost - Subtle with teal glow on hover
                    'text-slate-300 bg-slate-800/50 hover:bg-teal-500/10 hover:text-teal-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/10 focus-visible:text-teal-300 focus-visible:ring-teal-500 active:scale-95 border border-slate-700/50 hover:border-teal-500/30': variant === 'ghost',
                },
                {
                    'px-3 py-1.5 text-sm rounded-lg': size === 'sm',
                    'px-6 py-2.5 text-sm rounded-lg': size === 'md',
                    'px-8 py-3.5 text-base rounded-xl': size === 'lg',
                },
                className
            )}
            {...props}
        >
            {/* Shimmer effect overlay */}
            <div className="absolute inset-0 -top-full bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:top-full transition-all duration-700 ease-out pointer-events-none" />

            {/* Content */}
            <span className="relative z-10 flex items-center gap-2">
                {children}
            </span>

            {/* Ripple effect background for primary */}
            {variant === 'primary' && (
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            )}
        </button>
    );
};