// @ts-check
const js = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const vitest = require('@vitest/eslint-plugin');
const eslintConfigPrettier = require('eslint-config-prettier/flat');

const noMocksMessage =
  'Testes usam o servidor e o banco reais; mocks, spies, stubs e fake timers não são permitidos (AGENTS.md).';

module.exports = defineConfig([
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: { js },
    extends: ['js/recommended'],
  },
  {
    files: ['eslint.config.js'],
    languageOptions: { sourceType: 'commonjs' },
  },
  {
    files: ['**/*.ts'],
    plugins: { js },
    extends: [
      'js/recommended',
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],
    },
  },
  {
    files: ['tests/**/*.ts'],
    extends: [vitest.configs.recommended],
    rules: {
      'vitest/no-restricted-vi-methods': [
        'error',
        Object.fromEntries(
          [
            'mock',
            'doMock',
            'unmock',
            'doUnmock',
            'importMock',
            'mockObject',
            'fn',
            'spyOn',
            'stubGlobal',
            'stubEnv',
            'useFakeTimers',
            'useRealTimers',
            'setSystemTime',
            'getMockedSystemTime',
            'getRealSystemTime',
            'advanceTimersByTime',
            'advanceTimersByTimeAsync',
            'advanceTimersToNextTimer',
            'advanceTimersToNextTimerAsync',
            'advanceTimersToNextFrame',
            'runAllTimers',
            'runAllTimersAsync',
            'runOnlyPendingTimers',
            'runOnlyPendingTimersAsync',
            'runAllTicks',
            'runAllImmediates',
            'clearAllTimers',
            'getTimerCount',
            'isFakeTimers',
          ].map((method) => [method, noMocksMessage]),
        ),
      ],
    },
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
    rules: {},
  },
  eslintConfigPrettier,
]);
