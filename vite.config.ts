import { cpSync, globSync } from 'node:fs';
import { dirname, extname, relative } from 'node:path';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { transform } from 'esbuild';
import { type Plugin, defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import pkg from './package.json' with { type: 'json' };

const dependencies = [
  ...Object.keys({
    ...(pkg.devDependencies || {}),
    ...(pkg.peerDependencies || {}),
  }),
  'react',
  'react-dom',
];

const injectCssAfterImports = (): Plugin => ({
  name: 'inject-css-after-imports',
  apply: (config, { command }) => command === 'build' && Boolean(config.build?.lib),
  enforce: 'post',
  generateBundle(_, bundle) {
    for (const chunk of Object.values(bundle)) {
      if (chunk.type !== 'chunk' || !chunk.viteMetadata?.importedCss.size) {
        continue;
      }
      const nodes = this.parse(chunk.code).body;
      const position = Math.max(
        0,
        ...nodes.filter((node) => node.type === 'ImportDeclaration' || 'directive' in node).map((node) => node.end),
      );
      const imports = [...chunk.viteMetadata.importedCss].map((cssFileName) => {
        const cssFilePath = relative(dirname(chunk.fileName), cssFileName).replaceAll(/[\\/]+/g, '/');
        return `\nimport '${cssFilePath.startsWith('.') ? cssFilePath : `./${cssFilePath}`}';`;
      });
      chunk.code = chunk.code.slice(0, position) + imports.join('') + chunk.code.slice(position);
    }
  },
});

// Adds `__name(fn, 'Button')` to every function, so component names survive when consumers minify
const keepNames = (): Plugin => ({
  name: 'keep-names',
  apply: (config, { command }) => command === 'build' && Boolean(config.build?.lib),
  // Run after Vite names the CSS files, so every build gives the same output
  enforce: 'post',
  async renderChunk(code) {
    const result = await transform(code, { keepNames: true, format: 'esm', target: 'esnext' });
    return { code: result.code, map: null };
  },
});

// https://vitejs.dev/config/
export default () => {
  return defineConfig({
    plugins: [
      {
        name: 'copy-css',
        apply: 'build',
        writeBundle() {
          for (const file of globSync('lib/css/*.css')) {
            cpSync(file, path.resolve(import.meta.dirname, 'dist', path.basename(file)));
          }
          cpSync(
            'lib/css/tokens/design-tokens-build/theme.css',
            path.resolve(import.meta.dirname, 'dist/tokens/design-tokens-build/theme.css'),
          );
        },
      },
      react(),
      keepNames(),
      injectCssAfterImports(),
      dts({
        outDirs: 'dist/types',
        entryRoot: '.',
      }),
    ],
    build: {
      // Keep component names readable in React DevTools. Let consumers minify in their own builds
      minify: false,
      cssCodeSplit: true,
      lib: {
        entry: [path.resolve(import.meta.dirname, 'lib/index.ts')],
        formats: ['es'],
        fileName: (format) => `index.${format}.js`,
      },
      rolldownOptions: {
        external: [...dependencies, 'react/jsx-runtime'],
        input: Object.fromEntries(
          globSync('lib/**/*.{ts,tsx}', {
            exclude: ['lib/**/*.d.ts', 'lib/test-utils/**'],
          })
            .filter((file) => !file.match(/\.stories\.tsx?$/))
            .map((file) => {
              return [
                // The name of the entry point
                // lib/nested/foo.ts becomes nested/foo
                relative('lib', file.slice(0, file.length - extname(file).length)),
                // The absolute path to the entry file
                // lib/nested/foo.ts becomes /project/lib/nested/foo.ts
                fileURLToPath(new URL(file, import.meta.url)),
              ];
            }),
        ),
        output: {
          assetFileNames: 'assets/[name][extname]',
          entryFileNames: '[name].js',
          hoistTransitiveImports: false,
          // The bundler renames `forwardRef(function Button…)` to `Button2` when it shadows `const Button`; this restores `.name`
          keepNames: true,
        },
      },
    },
  });
};
