import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ['src/**/*.tsx'],
    rules: {
      // Copy lives in src/content, never as text in JSX.
      'react/jsx-no-literals': ['error', { noStrings: true, ignoreProps: true, allowedStrings: ['·', '/', ':', ',', '(', ')'] }],
      // Inline style objects only for dynamic values (CSS variables, measured positions).
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXAttribute[name.name='style'] Property > Literal[value=/^#|\\d+px$/]",
          message: 'No raw colors or px in inline styles. Use a token: var(--token).',
        },
      ],
    },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'src/tokens/tokens.ts', 'src/components/Icon/icons.generated.ts']),
]);

export default eslintConfig;
