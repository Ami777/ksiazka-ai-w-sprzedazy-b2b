import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: [
      'dist',
      // These legacy files are macOS resource forks, not TypeScript sources.
      'src/components/book-layout.tsx',
      'src/components/checklist-page.tsx',
      'src/components/content-page-with-sidebar.tsx',
      'src/components/content-page.tsx',
      'src/components/decision-tree-page.tsx',
      'src/components/numbered-list-page.tsx',
      'src/components/profile-page.tsx',
      'src/components/prompt-page.tsx',
      'src/components/table-page.tsx',
      'src/components/tweet-page.tsx',
    ],
  },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
)
