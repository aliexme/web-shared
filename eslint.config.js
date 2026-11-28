import path from 'node:path'
import stylisticMigratePlugin from '@stylistic/eslint-plugin-migrate'
import { defineConfig, includeIgnoreFile } from 'eslint/config'
import eslintConfigPrettier from 'eslint-config-prettier/flat'
import eslintConfigRecommended from '@aliexme/eslint-config'
import eslintConfigAstro from '@aliexme/eslint-config/astro'
import eslintConfigReact from '@aliexme/eslint-config/react'
import eslintConfigSvelte from '@aliexme/eslint-config/svelte'
import eslintConfigVue from '@aliexme/eslint-config/vue'

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore')

export default defineConfig([
  includeIgnoreFile(gitignorePath),
  eslintConfigRecommended,
  eslintConfigReact,
  eslintConfigVue,
  eslintConfigSvelte,
  eslintConfigAstro,
  eslintConfigPrettier,
  {
    plugins: {
      // @ts-expect-error stylisticMigratePlugin is not assignable to type 'Plugin'
      '@stylistic/migrate': stylisticMigratePlugin,
    },
    rules: {
      '@stylistic/migrate/migrate': 'error',
    },
  },
])
