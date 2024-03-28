module.exports = {
  env: {
    'jest/globals': true,
  },
  root: true,
  extends: '@react-native-community',
  parser: '@babel/eslint-parser',
  rules: {
    'react-hooks/exhaustive-deps': 'off',
    quotes: ['error', 'single'],
    'object-curly-spacing': ['warn', 'always'],
    'array-bracket-spacing': ['warn', 'never'],
    'react/require-default-props': ['error'],
    'react/default-props-match-prop-types': ['error'],
    'react/sort-prop-types': ['error'],
    'react/no-unstable-nested-components': [
      'warn',
      {
        allowAsProps: true,
      },
    ],
    'prettier/prettier': [
      'off',
      {
        'no-inline-styles': false,
      },
    ],
    'react-native/no-inline-styles': 0,
    'no-shadow': 'off',
    '@typescript-eslint/no-shadow': 'error',
  },
  settings: {
    'import/resolver': {
      'babel-module': {},
    },
  },
};
