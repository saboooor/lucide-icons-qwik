<p align="center">
  <a href="https://github.com/lucide-icons/lucide#gh-light-mode-only">
    <img src="https://lucide.dev/lucide-logo-repo.svg#gh-light-mode-only" alt="Lucide - Beautiful & consistent icon toolkit made by the community. Open-source project and a fork of Feather Icons." width="240">
  </a>
  <a href="https://github.com/lucide-icons/lucide#gh-dark-mode-only">
    <img src="https://lucide.dev/lucide-logo-repo-dark.svg#gh-dark-mode-only" alt="Lucide - Beautiful & consistent icon toolkit made by the community. Open-source project and a fork of Feather Icons." width="240">
  </a>
  <a href="https://github.com/qwikDev/qwik">
    <img alt="Qwik Logo" width="240" src="https://raw.githubusercontent.com/QwikDev/qwik/main/packages/docs/public/logos/qwik.svg" />
  </a>
</p>

<p align="center">
  Unofficial Lucide icon library for Qwik applications.
</p>

<div align="center">

[![npm](https://img.shields.io/npm/v/lucide-icons-qwik?color=blue)](https://www.npmjs.com/package/lucide-icons-qwik)
![NPM Downloads](https://img.shields.io/npm/dw/lucide-icons-qwik)
[![GitHub](https://img.shields.io/github/license/lucide-icons/lucide)](https://lucide.dev/license)

</div>

<p align="center">
  <a href="https://lucide.dev/guide/">About Lucide</a>
  ·
  <a href="https://lucide.dev/icons/">Lucide Icons</a>
  ·
  <a href="https://lucide.dev/license">License</a>
</p>

# Lucide Qwik

An unofficial implementation of the lucide icon library for Qwik applications, continuing development from [lucide-qwik](https://github.com/egmaleta/lucide-qwik) to be up-to-date.

## Installation

```sh
pnpm add lucide-icons-qwik
```

```sh
npm install lucide-icons-qwik
```

```sh
yarn add lucide-icons-qwik
```

```sh
bun add lucide-icons-qwik
```

## Documentation

#### Include

For smaller client builds, import each icon directly. The Qwik v2 optimizer can emit chunks for unused icons when it processes the package root.

```ts
import AlarmClockCheck from 'lucide-icons-qwik/icons/AlarmClockCheck';
```

The package root also supports named imports and namespace imports.

```ts
import { ThumbsUp } from 'lucide-icons-qwik';
```

```tsx
import { component$ } from '@qwik.dev/core';
import * as Icons from 'lucide-icons-qwik';

export const App = component$(() => (
  <div>
    <Icons.ThumbsUp />
    <Icons.BatteryCharging />
  </div>
));
```

Upstream aliases such as `AlarmClockCheck` and `AlarmCheck` share one component and the same Lucide CSS class. Both `InfinityIcon` and `Infinity` work. Use `InfinityIcon` to avoid shadowing the JavaScript global.

This release uses Qwik v2. Install a compatible `@qwik.dev/core` peer in your app. CommonJS consumers need a Node release with synchronous ESM support (Node 20.19+, 22.12+ or a newer LTS).

#### Props

`IconProps` is based on Qwik’s `SVGProps<SVGSVGElement>`. Set both dimensions with a number or an SVG length such as `size="1em"`. Qwik class lists, including arrays and conditional class objects, extend the built-in Lucide classes. The SVG also receives attributes such as `role`, `aria-label`, `style`, and `onClick$`.

| Lucide prop      | Type or values                       | SVG attribute        | Default        |
| ---------------- | ------------------------------------ | -------------------- | -------------- |
| `size`           | number or string                     | `width` and `height` | `24`           |
| `color`          | string                               | `stroke`             | `currentColor` |
| `strokeWidth`    | number                               | `stroke-width`       | `2`            |
| `strokeLinecap`  | `round`, `butt`, `square`, `inherit` | `stroke-linecap`     | `round`        |
| `strokeLinejoin` | `round`, `miter`, `bevel`, `inherit` | `stroke-linejoin`    | `round`        |

You can use the native SVG stroke attributes directly. If you supply both forms, the Lucide prop takes priority in either order. An omitted or `undefined` Lucide prop falls back to the SVG value, then the default. A stroke width of `0` stays zero.

`fill` defaults to `none` and `viewBox` defaults to `0 0 24 24`. CSS rules and inline styles can override the fill and stroke attributes.

```tsx
import { component$ } from '@qwik.dev/core';
import Heart from 'lucide-icons-qwik/icons/Heart';

export const Favorite = component$(() => (
  <Heart
    size={32}
    fill="tomato"
    stroke="maroon"
    stroke-width="1.5"
    role="img"
    aria-label="Favorite"
  />
));
```

Use `title` and `description` to render SVG `<title>` and `<desc>` elements before the icon paths. For a decorative icon, use `aria-hidden="true"`.

```tsx
<Heart
  role="img"
  size="1em"
  title="Favorite"
  description="Saved to your list"
/>
```

You can also nest SVG elements such as `<defs>` inside an icon. For icons that mount or switch on the client, prefer the text props above. Qwik 2.0.0-rc.6 can drop text in slotted elements during client-side mounting.

## Local development

Run `vp install`, then `vp run build` to generate the icons and their declarations. Run `vp check` and `vp test run` to verify changes.

After updating the upstream package, `vp run build.icons` refreshes the generated modules and the exact alias paths in `package.json`. Keep the manifest changes with the dependency update. The generated source files stay outside version control.

## Community

[Lucide Discord server](https://discord.gg/EH6nSts)
Join the [Luminescent Discord server](https://discord.gg/sf5Hty88TR) for support for this unofficial package

## License

Lucide is licensed under the ISC license. See [LICENSE](https://lucide.dev/license).
This library is licensed under [MIT License](https://github.com/LuminescentDev/lucide-icons-qwik/blob/main/LICENSE 'https://github.com/LuminescentDev/lucide-icons-qwik/blob/main/LICENSE').
