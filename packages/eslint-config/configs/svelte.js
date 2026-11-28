import { defineConfig } from 'eslint/config'
import eslintPluginSvelte from 'eslint-plugin-svelte'

export default defineConfig([
  eslintPluginSvelte.configs.recommended,
  {
    name: '@aliexme/eslint-config/svelte',
    files: ['**/*.svelte', '**/*.svelte.js', '**/*.svelte.ts'],
    rules: {
      'prefer-const': 'off',
    },
  },
])
