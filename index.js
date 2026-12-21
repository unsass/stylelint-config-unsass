export default {
    extends: [
        '@front-factory/stylelint-config'
    ],
    rules: {
        'at-rule-no-unknown': null,
        'at-rule-no-vendor-prefix': true,
        'declaration-property-unit-allowed-list': {
            'font-size': [
                'em',
                'rem',
                'px',
                '%'
            ]
        },
        'function-url-quotes': [
            'always',
            {
                except: [
                    'empty'
                ]
            }
        ],
        'max-nesting-depth': [
            3,
            {
                ignoreAtRules: [
                    'media',
                    'include'
                ]
            }
        ],
        '@stylistic/scss/function-parentheses-newline-inside': 'never-multi-line',
        // Kebab-case, with `_` or `-` for the private members of a module.
        'scss/at-function-pattern': [
            '^([-_]?[a-z][a-z0-9]*)(-[a-z0-9]+)*$',
            {
                message: name => `Expected function name "${name}" to be kebab-case`
            }
        ],
        'scss/at-mixin-pattern': [
            '^([-_]?[a-z][a-z0-9]*)(-[a-z0-9]+)*$',
            {
                message: name => `Expected mixin name "${name}" to be kebab-case`
            }
        ]
    }
};
