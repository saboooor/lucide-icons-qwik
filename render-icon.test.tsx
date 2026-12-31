/** @jsxImportSource @qwik.dev/core */
import { component$, type JSXOutput } from '@qwik.dev/core';
import { renderToString } from '@qwik.dev/core/server';
import { expect, test } from 'vite-plus/test';
import { BaseIcon, type IconProps } from './src/components/base-icon';
import { renderIcon } from './src/components/render-icon';

// Exercise the generated component boundary without requiring generated files.
const Example = component$((props: IconProps) =>
  renderIcon(
    'Example',
    props,
    <path d="M0 0h8" />,
    <circle cx="4" cy="4" r="2" />
  )
);

async function renderSvg(icon: JSXOutput) {
  const { html } = await renderToString(icon, { containerTagName: 'div' });
  // Qwik also serializes unprojected children outside the SVG.
  return html.match(/<svg\b[^>]*>[\s\S]*?<\/svg>/)?.[0];
}

test('an icon projects accessible SVG content before its geometry', async () => {
  const svg = await renderSvg(
    <Example role="img" aria-labelledby="label" aria-describedby="detail">
      <title id="label">Favorite</title>
      <desc id="detail">Saved to your list</desc>
    </Example>
  );
  expect(svg).toContain('aria-labelledby="label"');
  expect(svg).toContain('aria-describedby="detail"');
  expect(svg).toMatch(/<title\b[^>]*id="label"[^>]*>Favorite<\/title>/);
  expect(svg).toMatch(
    /<desc\b[^>]*id="detail"[^>]*>Saved to your list<\/desc>/
  );
  expect(svg?.match(/<(?:title|desc|path|circle)\b/g)).toEqual([
    '<title',
    '<desc',
    '<path',
    '<circle',
  ]);
  expect(svg).toContain('d="M0 0h8"');
});

test('native names and Qwik class lists preserve the icon class', async () => {
  const svg = await renderSvg(
    <Example
      name="rating"
      class={['badge', { active: true, hidden: false }]}
      size="1em"
    />
  );
  expect(svg).toContain('name="rating"');
  expect(svg).toContain('class="lucide lucide-Example badge active"');
  expect(svg).toContain('width="1em"');
  expect(svg).toContain('height="1em"');
});

test('BaseIcon uses its name for the class and renders custom geometry', async () => {
  const svg = await renderSvg(
    <BaseIcon name="Custom">
      <circle cx="12" cy="12" r="5" />
    </BaseIcon>
  );
  expect(svg).toContain('class="lucide lucide-Custom"');
  expect(svg).not.toContain('name="Custom"');
  expect(svg).toContain('<circle');
});

test('title and description render as SVG text without depending on a slot', async () => {
  const svg = await renderSvg(
    <Example title="Favorites" description={'Tom & Eve <3'} role="img" />
  );
  expect(svg).toMatch(/<title\b[^>]*>Favorites<\/title>/);
  expect(svg).toMatch(/<desc\b[^>]*>Tom &amp; Eve &lt;3<\/desc>/);
  expect(svg).not.toMatch(/<svg\b[^>]*\s(?:title|description)=/);
  expect(svg).toContain('d="M0 0h8"');
});
