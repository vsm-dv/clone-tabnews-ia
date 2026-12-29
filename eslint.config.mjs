import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import vitest from '@vitest/eslint-plugin';
import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: ['tests/**/*.{js,jsx,mjs,cjs}'],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      'vitest/no-restricted-vi-methods': [
        'error',
        {
          doMock: 'Mocks não são permitidos nos testes.',
          doUnmock: 'Mocks não são permitidos nos testes.',
          fn: 'Mocks não são permitidos nos testes.',
          mock: 'Mocks não são permitidos nos testes.',
          spyOn: 'Mocks não são permitidos nos testes.',
          unmock: 'Mocks não são permitidos nos testes.',
        },
      ],
    },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);

export default eslintConfig;
