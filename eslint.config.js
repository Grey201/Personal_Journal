// import js from '@eslint/js';
// import globals from 'globals';
// import pluginReact from 'eslint-plugin-react';
// import pluginReactHooks from 'eslint-plugin-react-hooks';
// import pluginReactRefresh from 'eslint-plugin-react-refresh';

// export default [
//   { ignores: ['dist', 'node_modules'] },

//   js.configs.recommended,

//   {
//     files: ['**/*.{js,jsx}'],
//     languageOptions: {
//       ecmaVersion: 'latest',
//       sourceType: 'module',
//       globals: {
//         ...globals.browser,
//         ...globals.node,
//       },
//       parserOptions: {
//         ecmaFeatures: { jsx: true },
//       },
//     },
//     plugins: {
//       react: pluginReact,
//       'react-hooks': pluginReactHooks,
//       'react-refresh': pluginReactRefresh,
//     },
//     rules: {
//       'react/react-in-jsx-scope': 'off',
//       'react/prop-types': 'off',

//       // Берём рекомендованные правила из плагина (без дубликатов!)
//       ...pluginReactHooks.configs.recommended.rules,

//       'react-refresh/only-export-components': [
//         'warn',
//         { allowConstantExport: true },
//       ],

//       // Твои кастомные правила (можно менять)
//       'no-unused-vars': 'warn', // ← только один раз!
//       'no-console': 'warn',

//       // Если хочешь строже — включи
//       // "react-hooks/exhaustive-deps": "error",
//       // "react-hooks/set-state-in-effect": "error",
//     },
//     settings: {
//       react: { version: 'detect' },
//     },
//   },
// ];

import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      quotes: ['warn', 'single'], // предпочитает одинарные кавычки
      'no-console': 'warn', // ругается на console.log
    },
  },
]);
