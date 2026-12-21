# Changelog

All notable changes to this project will be documented in this file. See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.1.0](https://github.com/unsass/stylelint-config-unsass/compare/v3.0.0...v3.1.0) (2026-12-21)

### Features

* allow the private prefix _ in function and mixin names ([e14cff8](https://github.com/unsass/stylelint-config-unsass/commit/e14cff8ccfafe04114942bd17833b2803e3d9dac))

### Dependencies

* **deps:** upgrade @front-factory/stylelint-config to 3.1.0 ([248ebed](https://github.com/unsass/stylelint-config-unsass/commit/248ebed58072f844b43ebc9f4a4703568e766464))

## [3.0.0](https://github.com/unsass/stylelint-config-unsass/compare/v2.5.0...v3.0.0) (2026-12-20)

### ⚠ BREAKING CHANGES

* requires stylelint ^18.1.0 as a peer dependency. The
  complete Front Factory code style reports errors on stylesheets that
  passed before: run `stylelint --fix` once. Overrides of @stylistic/
  rules must use the @stylistic/scss/ prefix.

### docs

* document the migration from 2.4 to 3.0 ([abd9dde](https://github.com/unsass/stylelint-config-unsass/commit/abd9ddece3dab808f5e0393d4565a9477ec916af))

## [2.5.0](https://github.com/unsass/stylelint-config-unsass/compare/v2.4.0...v2.5.0) (2026-12-20)

### ⚠ BREAKING CHANGES

* **deps:** requires stylelint ^18.1.0 as a peer dependency. The
  complete Front Factory code style reports errors on stylesheets that
  passed before: run `stylelint --fix` once. Overrides of @stylistic/
  rules must use the @stylistic/scss/ prefix.

### Dependencies

* **deps:** upgrade to @front-factory/stylelint-config v3 and Stylelint 18 ([067676e](https://github.com/unsass/stylelint-config-unsass/commit/067676e7502cf213da52f137443add906e78233e))

## [2.4.0](https://github.com/unsass/stylelint-config-unsass/compare/v2.3.0...v2.4.0) (2026-09-20)

### Dependencies

* **deps:** bump to `stylelint` 17.15.0 and its shared configs ([55e6a50](https://github.com/unsass/stylelint-config-unsass/commit/55e6a5081fc3e61271e2949dc18d26d0d4836217))
* **deps:** move `stylelint` to peer dependencies ([02a5f44](https://github.com/unsass/stylelint-config-unsass/commit/02a5f44d0c3bc13cbbf281a3096db028f186b514))
* **deps:** require node >=22 ([d5ff60a](https://github.com/unsass/stylelint-config-unsass/commit/d5ff60a5d921d89a6d8c510baf924929c83017a1))

## [2.3.0](https://github.com/unsass/stylelint-config-unsass/compare/v2.2.0...v2.3.0) (2026-01-06)

### Dependencies

* **deps:** bump to `@front-factory/stylelint-config` 1.12.1 ([9d86779](https://github.com/unsass/stylelint-config-unsass/commit/9d86779db50f1971d59d487452d1795c551e571f))

## 2.2.0 (2025-09-04)

* chore(deps): bump to `semantic-release` 24.2.7 ([29cb7b5](https://github.com/unsass/stylelint-config-unsass/commit/29cb7b5))
* feat(deps): bump to `@front-factory/stylelint-config` 1.12.0 ([eae163f](https://github.com/unsass/stylelint-config-unsass/commit/eae163f))

## 2.1.0 (2025-07-05)

* feat(deps): bump to `@front-factory/stylelint-config` 1.11.0 ([853327f](https://github.com/unsass/stylelint-config-unsass/commit/853327f))
* chore: update `README.md` ([f2d4ab9](https://github.com/unsass/stylelint-config-unsass/commit/f2d4ab9))
* chore(deps): bump to `semantic-release` 24.2.6 ([b6ba798](https://github.com/unsass/stylelint-config-unsass/commit/b6ba798))

## 2.0.0 (2025-06-12)

* feat(rules): extend `@front-factory/stylelint-config` by default ([26bb23b](https://github.com/unsass/stylelint-config-unsass/commit/26bb23b))
* feat(rules): migrate some rules to `@stylistic/stylelint-plugin` ([7fc2756](https://github.com/unsass/stylelint-config-unsass/commit/7fc2756))
* ci: add node 18 ([17cefb3](https://github.com/unsass/stylelint-config-unsass/commit/17cefb3))
* ci: rename `node.js.yml` to `publish.yml` ([56546a6](https://github.com/unsass/stylelint-config-unsass/commit/56546a6))
* ci: update `dependabot.yml` ([af233ee](https://github.com/unsass/stylelint-config-unsass/commit/af233ee))
* ci: update `node.js.yml` ([ce84ba5](https://github.com/unsass/stylelint-config-unsass/commit/ce84ba5))
* chore: drop node 14 for node 16 ([5326060](https://github.com/unsass/stylelint-config-unsass/commit/5326060))
* chore: switch to ESM ([c77cce3](https://github.com/unsass/stylelint-config-unsass/commit/c77cce3))
* chore: update `.gitattributes` ([cba1ccc](https://github.com/unsass/stylelint-config-unsass/commit/cba1ccc))
* chore: update `package-lock.json` ([3355b69](https://github.com/unsass/stylelint-config-unsass/commit/3355b69))
* chore: update `README.md` ([bd28bc6](https://github.com/unsass/stylelint-config-unsass/commit/bd28bc6))
* chore: update README.md ([2a2ba40](https://github.com/unsass/stylelint-config-unsass/commit/2a2ba40))
* chore(deps): bump to `husky` 8.0.3 ([fdb866e](https://github.com/unsass/stylelint-config-unsass/commit/fdb866e))
* chore(deps): bump to `husky` 9.1.7 ([237268e](https://github.com/unsass/stylelint-config-unsass/commit/237268e))
* chore(deps): bump to `semantic-release` 20.1.1 ([79291c3](https://github.com/unsass/stylelint-config-unsass/commit/79291c3))
* chore(deps): clean `package-lock.json` ([a8cc747](https://github.com/unsass/stylelint-config-unsass/commit/a8cc747))
* build(deps)!: bump to `stylelint` 16.20.0 ([b727e12](https://github.com/unsass/stylelint-config-unsass/commit/b727e12))


### BREAKING CHANGE

* bump to `stylelint` 16.20.0

## [1.0.1](https://github.com/unsass/stylelint-config-unsass/compare/v1.0.0...v1.0.1) (2022-08-31)


### Bug Fixes

* move some dependencies to `devDependencies` ([9a7606d](https://github.com/unsass/stylelint-config-unsass/commit/9a7606dd810266af1522f30f0d944f9b1b87fcb6))
* packages vulnerabilities ([edf0bed](https://github.com/unsass/stylelint-config-unsass/commit/edf0bedd74288cf57fdf3a3593ec9d78ac7be964))

## 1.0.0 (2022-02-16)


### Features

* add main rules ([07c0b0c](https://github.com/unsass/stylelint-config-unsass/commit/07c0b0cc176c09e153a184b8c70d35ebf8ddccca))
