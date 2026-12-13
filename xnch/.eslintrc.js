const NEXT_CONFIG = {
  extends: ['next/core-web-vitals'],
  rules: {
    '@next/next/no-img-element': 'off',
    'react/no-unescaped-entities': 'off',
    // The design language renders literal "//" prefixes as visible text.
    'react/jsx-no-comment-textnodes': 'off',
  },
}

module.exports = NEXT_CONFIG