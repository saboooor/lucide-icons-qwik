import { qwikVite } from "@qwik.dev/core/optimizer";
import { qwikRouter } from "@qwik.dev/router/vite";
import { defineConfig, type UserConfig, lazyPlugins } from "vite-plus";
import pkg from "./package.json";
import { lint, fmt } from "./vite.lint";

export default defineConfig(({ mode }): UserConfig => {
  return {
    staged: {
      "*": "vp check --fix"
    },
    lint, fmt,
    resolve: {
      tsconfigPaths: true,
    },
    build: {
      outDir: "lib",
      target: "es2020",
      lib: {
        entry: "./src/index",
        formats: ["es"] as const,
        // Qwik v2 is ESM-only. Node's require(esm) can load the same modules.
        fileName: (_, name) =>
          name.endsWith(".qwik") ? `${name}.js` : `${name}.qwik.mjs`,
      },
      rollupOptions: {
        output: {
          preserveModules: true,
          preserveModulesRoot: "src",
        },
        // externalize deps that shouldn't be bundled into the library
        external: [/^node:/, ...Object.keys(pkg.peerDependencies)],
      },
    },
    plugins:
      mode === "test"
        ? [qwikVite()]
        : lazyPlugins(() =>
            mode === "lib" ? [qwikVite()] : [qwikVite(), qwikRouter()]
          ),
  }
});
