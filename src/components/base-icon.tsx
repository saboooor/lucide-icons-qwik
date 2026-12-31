import { component$, Slot, type SVGProps } from '@qwik.dev/core';

export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  'width' | 'height' | 'class'
> {
  size?: number;
  class?: string;
  color?: string;
  strokeWidth?: number;
  strokeLinecap?: 'round' | 'butt' | 'square' | 'inherit' | undefined;
  strokeLinejoin?: 'round' | 'inherit' | 'miter' | 'bevel' | undefined;
}

export interface BaseIconProps extends IconProps {
  name: string;
}

export const BaseIcon = component$(
  ({
    name,
    class: className,
    size = 24,
    viewBox = '0 0 24 24',
    fill = 'none',
    stroke = 'currentColor',
    'stroke-width': nativeStrokeWidth = 2,
    'stroke-linecap': nativeLinecap = 'round',
    'stroke-linejoin': nativeLinejoin = 'round',
    color,
    strokeWidth,
    strokeLinecap,
    strokeLinejoin,
    ...restProps
  }: BaseIconProps) => {
    return (
      <svg
        {...restProps}
        xmlns="http://www.w3.org/2000/svg"
        viewBox={viewBox}
        fill={fill}
        width={size}
        height={size}
        stroke={color ?? stroke}
        stroke-width={strokeWidth ?? nativeStrokeWidth}
        stroke-linecap={strokeLinecap ?? nativeLinecap}
        stroke-linejoin={strokeLinejoin ?? nativeLinejoin}
        class={['lucide', `lucide-${name}`, className]}
      >
        <Slot />
      </svg>
    );
  }
);
