import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lucianovillanuevar.github.io',
  base: '/portfolio',
  trailingSlash: 'always',
  integrations: [{
    name: 'local-design-system-preview',
    hooks: {
      'astro:config:setup'({ command, injectRoute }) {
        if (command === 'dev') {
          injectRoute({ pattern: '/__design-system', entrypoint: './src/dev/DesignSystemPreview.astro' });
        }
      },
    },
  }],
});
