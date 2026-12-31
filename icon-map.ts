import { icons, type IconNode } from 'lucide';

export function iconMap(input: Record<string, IconNode> = icons) {
  const components = new Map<string, IconNode>();
  const aliases = new Map<string, string>();
  const byShape = new Map<string, string>();

  for (const [name, icon] of Object.entries(input)) {
    // Keep the original component name, CSS class and direct import for each shape.
    const shape = JSON.stringify(icon);
    let component = byShape.get(shape);
    if (!component) {
      component = name === 'Infinity' ? 'InfinityIcon' : name;
      components.set(component, icon);
      byShape.set(shape, component);
    }
    if (name !== component) aliases.set(name, component);
  }

  return { components, aliases };
}
