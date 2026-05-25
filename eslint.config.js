import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', '.next', 'node_modules']),
  // API routes and server files — Node.js globals
  {
    files: ['src/app/api/**/*.ts', 'src/app/sitemap.ts'],
    languageOptions: {
      globals: { ...globals.node },
    },
  },
  // All TypeScript/TSX source files
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
    ],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      // Downgrade to warnings — code quality, not correctness
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      'react-hooks/set-state-in-effect': 'warn',
      'react-refresh/only-export-components': 'off',

      // Keep as errors — actual correctness issues
      'react-hooks/rules-of-hooks': 'error',
    },
  },
])
