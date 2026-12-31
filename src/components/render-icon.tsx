import { Slot, type JSXOutput, type SVGProps } from '@qwik.dev/core';

export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  'width' | 'height'
> {
  size?: number | string;
  title?: string;
  description?: string;
  color?: string;
  strokeWidth?: number;
  strokeLinecap?: 'round' | 'butt' | 'square' | 'inherit' | undefined;
  strokeLinejoin?: 'round' | 'inherit' | 'miter' | 'bevel' | undefined;
}

// Each generated component keeps its own Qwik identity. Sharing only the SVG
// renderer lets its slot project directly before the Lucide geometry.
export function renderIcon(
  name: string,
  {
    class: className,
    title,
    description,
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
  }: IconProps,
  ...geometry: JSXOutput[]
): JSXOutput {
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
      {title && <title>{title}</title>}
      {description && <desc>{description}</desc>}
      <Slot />
      {geometry}
    </svg>
  );
}
