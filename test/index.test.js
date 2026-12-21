// ============================================================================================= //
//                                            CONFIG                                             //
// ============================================================================================= //

import assert from 'node:assert/strict';
import { test } from 'node:test';
import stylelint from 'stylelint';
import config from '../index.js';

async function lint(code, codeFilename = 'a.scss') {
    const { results } = await stylelint.lint({
        code,
        codeFilename,
        config
    });

    return results[0];
}

async function rules(code) {
    return (await lint(code)).warnings.map(warning => warning.rule);
}

test('has no deprecated, unknown or misconfigured rules', async () => {
    for (const file of [
        'a.css',
        'a.scss'
    ]) {
        const result = await lint('.a {\n    color: red;\n}\n', file);

        assert.deepEqual(result.deprecations, [], file);
        assert.deepEqual(result.invalidOptionWarnings, [], file);
        assert.deepEqual(result.warnings, [], file);
    }
});

test('allows only relative and pixel units for font sizes', async () => {
    assert.deepEqual(await rules('.a {\n    font-size: 1.5rem;\n}\n'), []);

    assert.deepEqual(await rules('.a {\n    font-size: 2vw;\n}\n'), [
        'declaration-property-unit-allowed-list'
    ]);
});

test('requires quotes in non-empty URLs', async () => {
    assert.deepEqual(await rules('.a {\n    background: url("a.png");\n}\n'), []);
    assert.deepEqual(await rules('.a {\n    background: url();\n}\n'), []);

    assert.deepEqual(await rules('.a {\n    background: url(a.png);\n}\n'), [
        'function-url-quotes'
    ]);
});

test('limits nesting to 3 levels, media queries and mixins aside', async () => {
    assert.deepEqual(await rules('.a {\n    .b {\n        .c {\n            .d {\n                color: red;\n            }\n        }\n    }\n}\n'), []);

    assert.deepEqual(await rules('.a {\n    .b {\n        .c {\n            .d {\n                .e {\n                    color: red;\n                }\n            }\n        }\n    }\n}\n'), [
        'max-nesting-depth'
    ]);
});

test('rejects vendor-prefixed at-rules', async () => {
    assert.deepEqual(await rules('@-webkit-keyframes fade {\n    from {\n        opacity: 0;\n    }\n}\n'), [
        'at-rule-no-vendor-prefix'
    ]);
});

test('keeps multi-line function arguments next to the parentheses', async () => {
    assert.deepEqual(await rules('.a {\n    background:\n        linear-gradient(\n            red,\n            blue\n        );\n}\n'), [
        '@stylistic/scss/function-parentheses-newline-inside',
        '@stylistic/scss/function-parentheses-newline-inside'
    ]);
});

test('allows `_` and `-` for private functions and mixins', async () => {
    for (const name of [
        'baseline',
        '-baseline',
        '_baseline',
        '_starts-with-digit'
    ]) {
        assert.deepEqual(await rules(`@function ${name}() {\n    @return 1;\n}\n\n@mixin ${name} {\n    color: red;\n}\n`), [], name);
    }

    assert.deepEqual(await rules('@function __baseline() {\n    @return 1;\n}\n\n@mixin Baseline {\n    color: red;\n}\n'), [
        'scss/at-function-pattern',
        'scss/at-mixin-pattern'
    ]);
});
