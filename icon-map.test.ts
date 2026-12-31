import { expect, test } from 'vite-plus/test';
import { icons } from 'lucide';
import { iconMap } from './icon-map';
import pkg from './package.json';

test('every upstream name resolves to its original geometry', () => {
  const { components, aliases } = iconMap();
  const missing = Object.entries(icons).filter(([name, icon]) => {
    const component = aliases.get(name) ?? name;
    return JSON.stringify(components.get(component)) !== JSON.stringify(icon);
  });
  expect(missing).toEqual([]);
  expect(components.size).toBe(
    new Set(Object.values(icons).map((icon) => JSON.stringify(icon))).size
  );
});

test('duplicate shapes reuse the first name without losing later aliases', () => {
  const { components, aliases } = iconMap({
    Badge: [['circle', { r: '3' }]],
    AlsoBadge: [['circle', { r: '3' }]],
    BadgeSmall: [['circle', { r: '1' }]],
    AlsoBADGE: [['circle', { r: '3' }]],
  });
  expect([...components.keys()]).toEqual(['Badge', 'BadgeSmall']);
  expect([...aliases]).toEqual([
    ['AlsoBadge', 'Badge'],
    ['AlsoBADGE', 'Badge'],
  ]);
});

test('the existing InfinityIcon name and the upstream spelling both resolve', () => {
  const { components, aliases } = iconMap();
  expect(components.get('InfinityIcon')).toEqual(icons.Infinity);
  expect(aliases.get('Infinity')).toBe('InfinityIcon');
});

test('direct imports share one module even for names differing only in case', () => {
  const { components, aliases } = iconMap();
  const names = [...components.keys()];
  expect(new Set(names.map((name) => name.toLowerCase())).size).toBe(
    names.length
  );
  const subpaths = Object.fromEntries(
    Object.entries(pkg.exports).filter(
      ([key]) => key.startsWith('./icons/') && key !== './icons/*'
    )
  );
  const expected = Object.fromEntries(
    [...aliases].map(([name, component]) => [
      `./icons/${name}`,
      pkg.exports['./icons/*'].replace('*', component),
    ])
  );
  expect(subpaths).toEqual(expected);
});
