// Enforces the no-hardcoding rule in CSS: these properties must use a token (var(--...)).
const tokenOnly = [
  '/color$/',
  'fill',
  'stroke',
  'background',
  'font-size',
  'font-weight',
  'line-height',
  'letter-spacing',
  'z-index',
  'opacity',
  'border-radius',
  'box-shadow',
  'transition-duration',
  'animation-duration',
  'transition-timing-function',
  'animation-timing-function',
  '/^(margin|padding)/',
  '/^(gap|row-gap|column-gap)$/',
  'font-family',
];

const config = {
  extends: ['stylelint-config-standard'],
  plugins: ['stylelint-declaration-strict-value'],
  ignoreFiles: ['src/styles/tokens.css', 'src/styles/typography.css', 'src/styles/media.css', '.next/**', 'node_modules/**'],
  rules: {
    'color-no-hex': true,
    'color-named': 'never',
    'selector-class-pattern': ['^[a-z][a-zA-Z0-9]*$|^[a-z][a-z0-9-]*$', { message: 'Use camelCase in CSS modules' }],
    'property-no-unknown': [true, { ignoreProperties: ['composes'] }],
    'value-keyword-case': ['lower', { camelCaseSvgKeywords: false, ignoreKeywords: ['currentColor'] }],
    'scale-unlimited/declaration-strict-value': [
      tokenOnly,
      {
        ignoreValues: ['0', 'none', 'inherit', 'initial', 'unset', 'transparent', 'currentcolor', 'auto', 'normal', '100%'],
        ignoreFunctions: false,
        disableFix: true,
      },
    ],
    'media-feature-name-no-unknown': null,
    'custom-media-pattern': null,
  },
};

export default config;
