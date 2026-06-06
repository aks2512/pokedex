import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

// 1. Carrega as regras do Next.js diretamente, evitando o loop do FlatCompat
const nextPlugin = require('@next/eslint-plugin-next');

// 2. Carrega as configurações modulares do Airbnb Extended
const airbnbExtended = require('eslint-config-airbnb-extended');

export default [
  {
    ignores: ['.next/*', 'node_modules/*', 'build/*', 'dist/*'],
  },
  js.configs.recommended,
  ...(airbnbExtended.configs?.recommended || []),
  ...(airbnbExtended.configs?.typescript || []),
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      '@next/next': nextPlugin,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,
      'react/react-in-jsx-scope': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
    },
  },
];
