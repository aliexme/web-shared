import { tailwindAtRules } from './tailwind.js'

/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss', './common.js'],
  rules: {
    'scss/at-rule-no-unknown': [true, { ignoreAtRules: tailwindAtRules }],
  },
}
