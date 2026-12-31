import { component$ } from '@qwik.dev/core';
import { renderIcon, type IconProps } from './render-icon.js';

export type { IconProps };

export interface BaseIconProps extends IconProps {
  name: string;
}

export const BaseIcon = component$(({ name, ...props }: BaseIconProps) =>
  renderIcon(name, props)
);
