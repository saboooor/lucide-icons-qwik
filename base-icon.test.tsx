/** @jsxImportSource @qwik.dev/core */
import { renderToString } from '@qwik.dev/core/server';
import { expect, test } from 'vite-plus/test';
import { BaseIcon, type IconProps } from './src/components/base-icon';

async function renderIcon(props: IconProps = {}) {
  const { html } = await renderToString(
    <BaseIcon name="Example" {...props} />,
    {
      containerTagName: 'div',
    }
  );
  return html.match(/<svg[^>]*>/)?.[0];
}

test('an unstyled icon retains the Lucide defaults', async () => {
  const svg = await renderIcon();
  expect(svg).toContain('class="lucide lucide-Example"');
  expect(svg).toContain('viewBox="0 0 24 24"');
  expect(svg).toContain('width="24"');
  expect(svg).toContain('height="24"');
  expect(svg).toContain('fill="none"');
  expect(svg).toContain('stroke="currentColor"');
  expect(svg).toContain('stroke-width="2"');
  expect(svg).toContain('stroke-linecap="round"');
  expect(svg).toContain('stroke-linejoin="round"');
});

test('fill and viewBox reach the SVG alongside classes and accessible labels', async () => {
  const svg = await renderIcon({
    fill: 'tomato',
    viewBox: '0 0 42 42',
    size: 35,
    class: 'favorite',
    role: 'img',
    'aria-label': 'Favorite',
  });
  expect(svg).toContain('fill="tomato"');
  expect(svg).toContain('viewBox="0 0 42 42"');
  expect(svg).toContain('width="35"');
  expect(svg).toContain('height="35"');
  expect(svg).toContain('class="lucide lucide-Example favorite"');
  expect(svg).toContain('role="img"');
  expect(svg).toContain('aria-label="Favorite"');
});

const nativeStroke = {
  stroke: 'lime',
  'stroke-width': '3.5px',
  'stroke-linecap': 'square',
  'stroke-linejoin': 'bevel',
} satisfies IconProps;

test('native stroke attributes preserve units and line settings', async () => {
  const svg = await renderIcon(nativeStroke);
  expect(svg).toContain('stroke="lime"');
  expect(svg).toContain('stroke-width="3.5px"');
  expect(svg).toContain('stroke-linecap="square"');
  expect(svg).toContain('stroke-linejoin="bevel"');
});

test('undefined shortcuts fall back to SVG values including zero', async () => {
  const svg = await renderIcon({
    ...nativeStroke,
    'stroke-width': 0,
    color: undefined,
    strokeWidth: undefined,
  });
  expect(svg).toContain('stroke="lime"');
  expect(svg).toContain('stroke-width="0"');
});

test('explicit shortcuts win in both prop orders without masking zero', async () => {
  const shortcuts = {
    color: 'blue',
    strokeWidth: 0,
    strokeLinecap: 'butt',
    strokeLinejoin: 'miter',
  } satisfies IconProps;
  for (const props of [
    { ...shortcuts, ...nativeStroke },
    { ...nativeStroke, ...shortcuts },
  ]) {
    const svg = await renderIcon(props);
    expect(svg).toContain('stroke="blue"');
    expect(svg).toContain('stroke-width="0"');
    expect(svg).toContain('stroke-linecap="butt"');
    expect(svg).toContain('stroke-linejoin="miter"');
  }
});
