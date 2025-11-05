import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default [
  // ignore build output
  { ignores: ['dist'] },

  // your normal JS/JSX rules (browser)
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },

  // **new override**: config files run in Node
  {
    files: [
      'vite.config.js',
      'postcss.config.js',
      'tailwind.config.js',
      '*.config.js'
    ],
    languageOptions: {
      // pull in all Node.js globals (module, require, process, etc.)
      globals: globals.node,
      parserOptions: {
        sourceType: 'script' // commonjs-style files
      },
    },
    rules: {
      // you can relax no-undef here or leave default
      'no-undef': 'off'
    }
  }
]
