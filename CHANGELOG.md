[Compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.11...v0.1.12)

## 🐛 Bug Fixes

- **types**: narrow Serializer value types from any to unknown ([67b5ec9](https://github.com/stacksjs/ts-cache/commit/67b5ec9)) _(by Chris Breuer <chris@stacksjs.com>)_

## 🧹 Chores

- release v0.1.12 ([7552b87](https://github.com/stacksjs/ts-cache/commit/7552b87)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Chris Breuer <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.10...v0.1.11)

## ⚡ Performance Improvements

- **build**: externalize dependencies, enable splitting, and export driver subpaths ([cf308f0](https://github.com/stacksjs/ts-cache/commit/cf308f0)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.11 ([cc9e393](https://github.com/stacksjs/ts-cache/commit/cc9e393)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.9...v0.1.10)

## 🚀 Features

- atomic add and increment on every driver ([2f91a53](https://github.com/stacksjs/ts-cache/commit/2f91a53)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🤖 Continuous Integration

- name the Pantry publish token PANTRY_TOKEN ([16e3a1d](https://github.com/stacksjs/ts-cache/commit/16e3a1d)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.10 ([97766f1](https://github.com/stacksjs/ts-cache/commit/97766f1)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.8...v0.1.9)

## 🐛 Bug Fixes

- **redis**: list keys with SCAN, so a listing never blocks the server ([861e47b](https://github.com/stacksjs/ts-cache/commit/861e47b)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🧹 Chores

- release v0.1.9 ([fad82b6](https://github.com/stacksjs/ts-cache/commit/fad82b6)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.7...v0.1.8)

## 🐛 Bug Fixes

- **redis**: connect to the host, port and credentials the driver is given ([f21f87c](https://github.com/stacksjs/ts-cache/commit/f21f87c)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🧹 Chores

- release v0.1.8 ([30b84cb](https://github.com/stacksjs/ts-cache/commit/30b84cb)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- run @stacksjs/logsmith, not the unrelated npm 'logsmith' ([5bf8287](https://github.com/stacksjs/ts-cache/commit/5bf8287)) _(by Chris <chrisbreuer93@gmail.com>)_
- release through @stacksjs/bumpx, not the unrelated npm 'bumpx' ([410c6be](https://github.com/stacksjs/ts-cache/commit/410c6be)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: dtsx 0.11.10 ([e29dd0c](https://github.com/stacksjs/ts-cache/commit/e29dd0c)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: dtsx 0.11.8, for declarations that parse ([8f101aa](https://github.com/stacksjs/ts-cache/commit/8f101aa)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.6...v0.1.7)

## 🐛 Bug Fixes

- **build**: build the CLI the bin field points at ([2f88636](https://github.com/stacksjs/ts-cache/commit/2f88636)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.7 ([480c901](https://github.com/stacksjs/ts-cache/commit/480c901)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.5...v0.1.6)

## ⚡ Performance Improvements

- **build**: cut the waste out of the published output ([9d332d4](https://github.com/stacksjs/ts-cache/commit/9d332d4)) _(by Chris <chrisbreuer93@gmail.com>)_

## 📚 Documentation

- link the community as stacksjs.com/discord ([13dcfb0](https://github.com/stacksjs/ts-cache/commit/13dcfb0)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.6 ([0cc956d](https://github.com/stacksjs/ts-cache/commit/0cc956d)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.4...v0.1.5)

## 🐛 Bug Fixes

- **redis**: preserve TTL and connection lifecycle ([48caa3d](https://github.com/stacksjs/ts-cache/commit/48caa3d)) _(by Chris <chrisbreuer93@gmail.com>)_
- **cache**: atomic take, stampede protection, allow updates when full ([d7fa4bf](https://github.com/stacksjs/ts-cache/commit/d7fa4bf)) _(by Chris <chrisbreuer93@gmail.com>)_
- **scripts**: stop double-generating CHANGELOG on release ([90eab71](https://github.com/stacksjs/ts-cache/commit/90eab71)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **tsconfig**: exclude docs from typecheck ([0ab76dc](https://github.com/stacksjs/ts-cache/commit/0ab76dc)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🤖 Continuous Integration

- **buddy-bot**: add daily cleanup cron to workflow ([7cb102b](https://github.com/stacksjs/ts-cache/commit/7cb102b)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **buddy-bot**: regenerate workflow from current template ([dac5012](https://github.com/stacksjs/ts-cache/commit/dac5012)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## 🧹 Chores

- release v0.1.5 ([ae51d4c](https://github.com/stacksjs/ts-cache/commit/ae51d4c)) _(by Chris <chrisbreuer93@gmail.com>)_
- upgrade to TypeScript 7 ([843689a](https://github.com/stacksjs/ts-cache/commit/843689a)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.37 ([3e14d38](https://github.com/stacksjs/ts-cache/commit/3e14d38)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.35 ([79bdc39](https://github.com/stacksjs/ts-cache/commit/79bdc39)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.33 ([84758a6](https://github.com/stacksjs/ts-cache/commit/84758a6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up @stacksjs/logsmith 0.2.3 ([05123b8](https://github.com/stacksjs/ts-cache/commit/05123b8)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up buddy-bot 0.9.20 ([715c7da](https://github.com/stacksjs/ts-cache/commit/715c7da)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: bump better-dx to ^0.2.15 ([b1f001c](https://github.com/stacksjs/ts-cache/commit/b1f001c)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- ignore pantry directory ([d0f0c5a](https://github.com/stacksjs/ts-cache/commit/d0f0c5a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock to pick up bun-plugin-dtsx@0.9.18 ([312af9a](https://github.com/stacksjs/ts-cache/commit/312af9a)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.3...v0.1.4)

### 🐛 Bug Fixes

- publish valid cache declarations ([26ebd4e](https://github.com/stacksjs/ts-cache/commit/26ebd4e))

### 🧹 Chores

- release v0.1.4 ([6f4403f](https://github.com/stacksjs/ts-cache/commit/6f4403f))
- use Pantry action for publish-commit and add job dependencies ([ec7c160](https://github.com/stacksjs/ts-cache/commit/ec7c160))
- **deps**: update all non-major dependencies (rebased) (#3071) ([e0f16d4](https://github.com/stacksjs/ts-cache/commit/e0f16d4)) ([#3071](https://github.com/stacksjs/ts-cache/issues/3071), [#3071](https://github.com/stacksjs/ts-cache/issues/3071))
- update better-dx to ^0.2.7 ([6b50b74](https://github.com/stacksjs/ts-cache/commit/6b50b74))
- enrich CLAUDE.md with detailed project context from README ([739cd2f](https://github.com/stacksjs/ts-cache/commit/739cd2f))
- update CLAUDE.md with project context and crosswind details ([640f160](https://github.com/stacksjs/ts-cache/commit/640f160))
- add proper claude code guidelines ([572511e](https://github.com/stacksjs/ts-cache/commit/572511e))
- use pantry monorepo action instead of pantry-setup ([33f84fa](https://github.com/stacksjs/ts-cache/commit/33f84fa))
- **deps**: update all non-major dependencies (#3070) ([4da7fd7](https://github.com/stacksjs/ts-cache/commit/4da7fd7)) ([#3070](https://github.com/stacksjs/ts-cache/issues/3070), [#3070](https://github.com/stacksjs/ts-cache/issues/3070))
- wip ([3b477da](https://github.com/stacksjs/ts-cache/commit/3b477da))
- wip ([2f71856](https://github.com/stacksjs/ts-cache/commit/2f71856))
- wip ([bb3048b](https://github.com/stacksjs/ts-cache/commit/bb3048b))
- wip ([903a9cf](https://github.com/stacksjs/ts-cache/commit/903a9cf))
- wip ([ec997c1](https://github.com/stacksjs/ts-cache/commit/ec997c1))
- wip ([b74a3f0](https://github.com/stacksjs/ts-cache/commit/b74a3f0))
- wip ([8c92eb4](https://github.com/stacksjs/ts-cache/commit/8c92eb4))
- wip ([531c223](https://github.com/stacksjs/ts-cache/commit/531c223))
- wip ([6e89dad](https://github.com/stacksjs/ts-cache/commit/6e89dad))
- wip ([daa5f3f](https://github.com/stacksjs/ts-cache/commit/daa5f3f))
- wip ([3159ab9](https://github.com/stacksjs/ts-cache/commit/3159ab9))
- wip ([e8f0d04](https://github.com/stacksjs/ts-cache/commit/e8f0d04))
- wip ([8ac4c6e](https://github.com/stacksjs/ts-cache/commit/8ac4c6e))

### Contributors

- Chris <chrisbreuer93@gmail.com>
- glennmichael123 <gtorregosa@gmail.com>

[Compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.3...HEAD)

### 🐛 Bug Fixes

- publish valid cache declarations ([26ebd4e](https://github.com/stacksjs/ts-cache/commit/26ebd4e))

### 🧹 Chores

- use Pantry action for publish-commit and add job dependencies ([ec7c160](https://github.com/stacksjs/ts-cache/commit/ec7c160))
- **deps**: update all non-major dependencies (rebased) (#3071) ([e0f16d4](https://github.com/stacksjs/ts-cache/commit/e0f16d4)) ([#3071](https://github.com/stacksjs/ts-cache/issues/3071), [#3071](https://github.com/stacksjs/ts-cache/issues/3071))
- update better-dx to ^0.2.7 ([6b50b74](https://github.com/stacksjs/ts-cache/commit/6b50b74))
- enrich CLAUDE.md with detailed project context from README ([739cd2f](https://github.com/stacksjs/ts-cache/commit/739cd2f))
- update CLAUDE.md with project context and crosswind details ([640f160](https://github.com/stacksjs/ts-cache/commit/640f160))
- add proper claude code guidelines ([572511e](https://github.com/stacksjs/ts-cache/commit/572511e))
- use pantry monorepo action instead of pantry-setup ([33f84fa](https://github.com/stacksjs/ts-cache/commit/33f84fa))
- **deps**: update all non-major dependencies (#3070) ([4da7fd7](https://github.com/stacksjs/ts-cache/commit/4da7fd7)) ([#3070](https://github.com/stacksjs/ts-cache/issues/3070), [#3070](https://github.com/stacksjs/ts-cache/issues/3070))
- wip ([3b477da](https://github.com/stacksjs/ts-cache/commit/3b477da))
- wip ([2f71856](https://github.com/stacksjs/ts-cache/commit/2f71856))
- wip ([bb3048b](https://github.com/stacksjs/ts-cache/commit/bb3048b))
- wip ([903a9cf](https://github.com/stacksjs/ts-cache/commit/903a9cf))
- wip ([ec997c1](https://github.com/stacksjs/ts-cache/commit/ec997c1))
- wip ([b74a3f0](https://github.com/stacksjs/ts-cache/commit/b74a3f0))
- wip ([8c92eb4](https://github.com/stacksjs/ts-cache/commit/8c92eb4))
- wip ([531c223](https://github.com/stacksjs/ts-cache/commit/531c223))
- wip ([6e89dad](https://github.com/stacksjs/ts-cache/commit/6e89dad))
- wip ([daa5f3f](https://github.com/stacksjs/ts-cache/commit/daa5f3f))
- wip ([3159ab9](https://github.com/stacksjs/ts-cache/commit/3159ab9))
- wip ([e8f0d04](https://github.com/stacksjs/ts-cache/commit/e8f0d04))
- wip ([8ac4c6e](https://github.com/stacksjs/ts-cache/commit/8ac4c6e))

### Contributors

- Chris <chrisbreuer93@gmail.com>
- glennmichael123 <gtorregosa@gmail.com>

[Compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.2...v0.1.3)

### 🧹 Chores

- release v0.1.3 ([f4af265](https://github.com/stacksjs/ts-cache/commit/f4af265)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update actions/checkout action to v6 (#32) ([bbb4c3e](https://github.com/stacksjs/ts-cache/commit/bbb4c3e)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#32](https://github.com/stacksjs/ts-cache/issues/32), [#32](https://github.com/stacksjs/ts-cache/issues/32))
- **deps**: update dependency actions/checkout to v6.0.2 (#2917) ([93f2e51](https://github.com/stacksjs/ts-cache/commit/93f2e51)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#2917](https://github.com/stacksjs/ts-cache/issues/2917), [#2917](https://github.com/stacksjs/ts-cache/issues/2917))
- **deps**: update dependency actions/setup-node to v6.2.0 (#2918) ([4747644](https://github.com/stacksjs/ts-cache/commit/4747644)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#2918](https://github.com/stacksjs/ts-cache/issues/2918), [#2918](https://github.com/stacksjs/ts-cache/issues/2918))
- **deps**: update dependency actions/cache to v5.0.3 (#2916) ([cad43fd](https://github.com/stacksjs/ts-cache/commit/cad43fd)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#2916](https://github.com/stacksjs/ts-cache/issues/2916), [#2916](https://github.com/stacksjs/ts-cache/issues/2916))
- **deps**: update all non-major dependencies (#2995) ([a6dc385](https://github.com/stacksjs/ts-cache/commit/a6dc385)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#2995](https://github.com/stacksjs/ts-cache/issues/2995), [#2995](https://github.com/stacksjs/ts-cache/issues/2995))
- wip ([30ef87d](https://github.com/stacksjs/ts-cache/commit/30ef87d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([a848208](https://github.com/stacksjs/ts-cache/commit/a848208)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([ccbf18c](https://github.com/stacksjs/ts-cache/commit/ccbf18c)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([e15e794](https://github.com/stacksjs/ts-cache/commit/e15e794)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([7b0bfdc](https://github.com/stacksjs/ts-cache/commit/7b0bfdc)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([85fb6c3](https://github.com/stacksjs/ts-cache/commit/85fb6c3)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- update cover & og-image ([ae5b1ea](https://github.com/stacksjs/ts-cache/commit/ae5b1ea)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- **deps**: update dependency better-dx to ^0.2.3 (#17) ([64609a3](https://github.com/stacksjs/ts-cache/commit/64609a3)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#17](https://github.com/stacksjs/ts-cache/issues/17), [#17](https://github.com/stacksjs/ts-cache/issues/17))
- wip ([ac2fb34](https://github.com/stacksjs/ts-cache/commit/ac2fb34)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([d985a83](https://github.com/stacksjs/ts-cache/commit/d985a83)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#16) ([2f87399](https://github.com/stacksjs/ts-cache/commit/2f87399)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#16](https://github.com/stacksjs/ts-cache/issues/16), [#16](https://github.com/stacksjs/ts-cache/issues/16))
- wip ([a943c82](https://github.com/stacksjs/ts-cache/commit/a943c82)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([9edad37](https://github.com/stacksjs/ts-cache/commit/9edad37)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([49c06af](https://github.com/stacksjs/ts-cache/commit/49c06af)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([4961a94](https://github.com/stacksjs/ts-cache/commit/4961a94)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([172ead1](https://github.com/stacksjs/ts-cache/commit/172ead1)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([868c859](https://github.com/stacksjs/ts-cache/commit/868c859)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([8dd0ac8](https://github.com/stacksjs/ts-cache/commit/8dd0ac8)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([372d79f](https://github.com/stacksjs/ts-cache/commit/372d79f)) _(by Chris <chrisbreuer93@gmail.com>)_
- add cursor and add clarity ([73249d4](https://github.com/stacksjs/ts-cache/commit/73249d4)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- **deps**: update actions/cache action to v4.3.0 (#4) ([cf2baa9](https://github.com/stacksjs/ts-cache/commit/cf2baa9)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#4](https://github.com/stacksjs/ts-cache/issues/4), [#4](https://github.com/stacksjs/ts-cache/issues/4))
- **deps**: update dependency @stacksjs/eslint-config to 4.14.0-beta.3 (#7) ([51a04e6](https://github.com/stacksjs/ts-cache/commit/51a04e6)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#7](https://github.com/stacksjs/ts-cache/issues/7), [#7](https://github.com/stacksjs/ts-cache/issues/7))
- **deps**: update all non-major dependencies (#14) ([fbc48a4](https://github.com/stacksjs/ts-cache/commit/fbc48a4)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#14](https://github.com/stacksjs/ts-cache/issues/14), [#14](https://github.com/stacksjs/ts-cache/issues/14))
- **deps**: update dependency actions/checkout to v5.0.0 (#13) ([06edc15](https://github.com/stacksjs/ts-cache/commit/06edc15)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#13](https://github.com/stacksjs/ts-cache/issues/13), [#13](https://github.com/stacksjs/ts-cache/issues/13))
- **deps**: update dependency actions/checkout to v5.0.0 (#8) ([ca92b37](https://github.com/stacksjs/ts-cache/commit/ca92b37)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#8](https://github.com/stacksjs/ts-cache/issues/8), [#8](https://github.com/stacksjs/ts-cache/issues/8))
- **deps**: update dependency bunfig to 0.15.0 (#9) ([0429263](https://github.com/stacksjs/ts-cache/commit/0429263)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#9](https://github.com/stacksjs/ts-cache/issues/9), [#9](https://github.com/stacksjs/ts-cache/issues/9))
- **deps**: update all non-major dependencies (#10) ([9b52c61](https://github.com/stacksjs/ts-cache/commit/9b52c61)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#10](https://github.com/stacksjs/ts-cache/issues/10), [#10](https://github.com/stacksjs/ts-cache/issues/10))
- **deps**: update dependency buddy-bot to 0.9.7 (#12) ([bbc3d2d](https://github.com/stacksjs/ts-cache/commit/bbc3d2d)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#12](https://github.com/stacksjs/ts-cache/issues/12), [#12](https://github.com/stacksjs/ts-cache/issues/12))
- update tooling ([ad42e32](https://github.com/stacksjs/ts-cache/commit/ad42e32)) _(by Adelino Ngomacha <adelinob335@gmail.com>)_
- theme color change ([13b014f](https://github.com/stacksjs/ts-cache/commit/13b014f)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- update fathom id ([1657d37](https://github.com/stacksjs/ts-cache/commit/1657d37)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- stargazer and sponsors ([ad3e08c](https://github.com/stacksjs/ts-cache/commit/ad3e08c)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- **deps**: update all non-major dependencies (#3) ([9491053](https://github.com/stacksjs/ts-cache/commit/9491053)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#3](https://github.com/stacksjs/ts-cache/issues/3), [#3](https://github.com/stacksjs/ts-cache/issues/3))

### Contributors

- _Adelino Ngomacha <adelinob335@gmail.com>_
- _Chris <chrisbreuer93@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_
- _cab-mikee <mike.cabz32@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.2...HEAD)

### 🧹 Chores

- **deps**: update actions/checkout action to v6 (#32) ([bbb4c3e](https://github.com/stacksjs/ts-cache/commit/bbb4c3e)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#32](https://github.com/stacksjs/ts-cache/issues/32), [#32](https://github.com/stacksjs/ts-cache/issues/32))
- **deps**: update dependency actions/checkout to v6.0.2 (#2917) ([93f2e51](https://github.com/stacksjs/ts-cache/commit/93f2e51)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#2917](https://github.com/stacksjs/ts-cache/issues/2917), [#2917](https://github.com/stacksjs/ts-cache/issues/2917))
- **deps**: update dependency actions/setup-node to v6.2.0 (#2918) ([4747644](https://github.com/stacksjs/ts-cache/commit/4747644)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#2918](https://github.com/stacksjs/ts-cache/issues/2918), [#2918](https://github.com/stacksjs/ts-cache/issues/2918))
- **deps**: update dependency actions/cache to v5.0.3 (#2916) ([cad43fd](https://github.com/stacksjs/ts-cache/commit/cad43fd)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#2916](https://github.com/stacksjs/ts-cache/issues/2916), [#2916](https://github.com/stacksjs/ts-cache/issues/2916))
- **deps**: update all non-major dependencies (#2995) ([a6dc385](https://github.com/stacksjs/ts-cache/commit/a6dc385)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#2995](https://github.com/stacksjs/ts-cache/issues/2995), [#2995](https://github.com/stacksjs/ts-cache/issues/2995))
- wip ([30ef87d](https://github.com/stacksjs/ts-cache/commit/30ef87d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([a848208](https://github.com/stacksjs/ts-cache/commit/a848208)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([ccbf18c](https://github.com/stacksjs/ts-cache/commit/ccbf18c)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([e15e794](https://github.com/stacksjs/ts-cache/commit/e15e794)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([7b0bfdc](https://github.com/stacksjs/ts-cache/commit/7b0bfdc)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([85fb6c3](https://github.com/stacksjs/ts-cache/commit/85fb6c3)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- update cover & og-image ([ae5b1ea](https://github.com/stacksjs/ts-cache/commit/ae5b1ea)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- **deps**: update dependency better-dx to ^0.2.3 (#17) ([64609a3](https://github.com/stacksjs/ts-cache/commit/64609a3)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#17](https://github.com/stacksjs/ts-cache/issues/17), [#17](https://github.com/stacksjs/ts-cache/issues/17))
- wip ([ac2fb34](https://github.com/stacksjs/ts-cache/commit/ac2fb34)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([d985a83](https://github.com/stacksjs/ts-cache/commit/d985a83)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#16) ([2f87399](https://github.com/stacksjs/ts-cache/commit/2f87399)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#16](https://github.com/stacksjs/ts-cache/issues/16), [#16](https://github.com/stacksjs/ts-cache/issues/16))
- wip ([a943c82](https://github.com/stacksjs/ts-cache/commit/a943c82)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([9edad37](https://github.com/stacksjs/ts-cache/commit/9edad37)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([49c06af](https://github.com/stacksjs/ts-cache/commit/49c06af)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([4961a94](https://github.com/stacksjs/ts-cache/commit/4961a94)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([172ead1](https://github.com/stacksjs/ts-cache/commit/172ead1)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([868c859](https://github.com/stacksjs/ts-cache/commit/868c859)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([8dd0ac8](https://github.com/stacksjs/ts-cache/commit/8dd0ac8)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([372d79f](https://github.com/stacksjs/ts-cache/commit/372d79f)) _(by Chris <chrisbreuer93@gmail.com>)_
- add cursor and add clarity ([73249d4](https://github.com/stacksjs/ts-cache/commit/73249d4)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- **deps**: update actions/cache action to v4.3.0 (#4) ([cf2baa9](https://github.com/stacksjs/ts-cache/commit/cf2baa9)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#4](https://github.com/stacksjs/ts-cache/issues/4), [#4](https://github.com/stacksjs/ts-cache/issues/4))
- **deps**: update dependency @stacksjs/eslint-config to 4.14.0-beta.3 (#7) ([51a04e6](https://github.com/stacksjs/ts-cache/commit/51a04e6)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#7](https://github.com/stacksjs/ts-cache/issues/7), [#7](https://github.com/stacksjs/ts-cache/issues/7))
- **deps**: update all non-major dependencies (#14) ([fbc48a4](https://github.com/stacksjs/ts-cache/commit/fbc48a4)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#14](https://github.com/stacksjs/ts-cache/issues/14), [#14](https://github.com/stacksjs/ts-cache/issues/14))
- **deps**: update dependency actions/checkout to v5.0.0 (#13) ([06edc15](https://github.com/stacksjs/ts-cache/commit/06edc15)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#13](https://github.com/stacksjs/ts-cache/issues/13), [#13](https://github.com/stacksjs/ts-cache/issues/13))
- **deps**: update dependency actions/checkout to v5.0.0 (#8) ([ca92b37](https://github.com/stacksjs/ts-cache/commit/ca92b37)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#8](https://github.com/stacksjs/ts-cache/issues/8), [#8](https://github.com/stacksjs/ts-cache/issues/8))
- **deps**: update dependency bunfig to 0.15.0 (#9) ([0429263](https://github.com/stacksjs/ts-cache/commit/0429263)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#9](https://github.com/stacksjs/ts-cache/issues/9), [#9](https://github.com/stacksjs/ts-cache/issues/9))
- **deps**: update all non-major dependencies (#10) ([9b52c61](https://github.com/stacksjs/ts-cache/commit/9b52c61)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#10](https://github.com/stacksjs/ts-cache/issues/10), [#10](https://github.com/stacksjs/ts-cache/issues/10))
- **deps**: update dependency buddy-bot to 0.9.7 (#12) ([bbc3d2d](https://github.com/stacksjs/ts-cache/commit/bbc3d2d)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#12](https://github.com/stacksjs/ts-cache/issues/12), [#12](https://github.com/stacksjs/ts-cache/issues/12))
- update tooling ([ad42e32](https://github.com/stacksjs/ts-cache/commit/ad42e32)) _(by Adelino Ngomacha <adelinob335@gmail.com>)_
- theme color change ([13b014f](https://github.com/stacksjs/ts-cache/commit/13b014f)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- update fathom id ([1657d37](https://github.com/stacksjs/ts-cache/commit/1657d37)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- stargazer and sponsors ([ad3e08c](https://github.com/stacksjs/ts-cache/commit/ad3e08c)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- **deps**: update all non-major dependencies (#3) ([9491053](https://github.com/stacksjs/ts-cache/commit/9491053)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#3](https://github.com/stacksjs/ts-cache/issues/3), [#3](https://github.com/stacksjs/ts-cache/issues/3))

### Contributors

- _Adelino Ngomacha <adelinob335@gmail.com>_
- _Chris <chrisbreuer93@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_
- _cab-mikee <mike.cabz32@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

## v0.1.1...main

[compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.1...main)

### 🏡 Chore

- Adjust deps ([b09c324](https://github.com/stacksjs/ts-cache/commit/b09c324))
- Adjust test file name ([937cec6](https://github.com/stacksjs/ts-cache/commit/937cec6))
- Use `ts-clone` ([d4c8f24](https://github.com/stacksjs/ts-cache/commit/d4c8f24))

### ❤️ Contributors

- Chris ([@chrisbbreuer](https://github.com/chrisbbreuer))

## v0.1.0...main

[compare changes](https://github.com/stacksjs/ts-cache/compare/v0.1.0...main)

### 🏡 Chore

- Adjust name ([a832b61](https://github.com/stacksjs/ts-cache/commit/a832b61))

### ❤️ Contributors

- Chris ([@chrisbbreuer](https://github.com/chrisbbreuer))

## ...main

### 🏡 Chore

- Initial commit ([a294b92](https://github.com/stacksjs/ts-cache/commit/a294b92))
- Wip ([faac546](https://github.com/stacksjs/ts-cache/commit/faac546))
- Lint ([dc82d0e](https://github.com/stacksjs/ts-cache/commit/dc82d0e))

### ❤️ Contributors

- Chris ([@chrisbbreuer](https://github.com/chrisbbreuer))
