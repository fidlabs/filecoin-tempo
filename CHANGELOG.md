# Changelog

## [0.8.0](https://github.com/fidlabs/filecoin-tempo/compare/v0.7.1...v0.8.0) (2026-12-30)


### Features

* **client:** adjust datasets count card to Hyperion response changes ([#42](https://github.com/fidlabs/filecoin-tempo/issues/42)) ([396c0b5](https://github.com/fidlabs/filecoin-tempo/commit/396c0b5be7a116884a30699026ed411863099e70))
* **client:** adjust FCSS SLA history chart to Hyperion response changes ([#43](https://github.com/fidlabs/filecoin-tempo/issues/43)) ([499ed10](https://github.com/fidlabs/filecoin-tempo/commit/499ed1037529fc6b7199d21f2f32e17a2a4e3b8d))


### Bug Fixes

* **husky:** use correct commit-msg hook for linting ([#40](https://github.com/fidlabs/filecoin-tempo/issues/40)) ([3720f21](https://github.com/fidlabs/filecoin-tempo/commit/3720f2190371c6c2e641540c330af1b260e753d1))

## [0.7.1](https://github.com/fidlabs/filecoin-tempo/compare/v0.7.0...v0.7.1) (2026-12-18)


### CI

* fix semantic pr workflow trigger ([#37](https://github.com/fidlabs/filecoin-tempo/issues/37)) ([5b849aa](https://github.com/fidlabs/filecoin-tempo/commit/5b849aa02c240c0b661b9a1a8121f4a0ea32630d))
* upgrade Node.js to 26 ([#36](https://github.com/fidlabs/filecoin-tempo/issues/36)) ([3bb23f7](https://github.com/fidlabs/filecoin-tempo/commit/3bb23f7a01883513cf1d9989d6f07f991cc355cf))


### Maintenance

* **deps-dev:** bump semver from 7.8.5 to 7.8.6 ([#34](https://github.com/fidlabs/filecoin-tempo/issues/34)) ([96813e1](https://github.com/fidlabs/filecoin-tempo/commit/96813e1c0ce2e39a6c41fd62cdf65247d4d06104))

## [0.7.0](https://github.com/fidlabs/filecoin-tempo/compare/v0.6.0...v0.7.0) (2026-12-17)


### Features

* client details page base ([#32](https://github.com/fidlabs/filecoin-tempo/issues/32)) ([9ef21a3](https://github.com/fidlabs/filecoin-tempo/commit/9ef21a38e6fcb54259286ede7410240fb62f0618))

## [0.6.0](https://github.com/fidlabs/filecoin-tempo/compare/v0.5.0...v0.6.0) (2026-12-15)


### Features

* adjust to Hyperion changes ([#30](https://github.com/fidlabs/filecoin-tempo/issues/30)) ([1dad52b](https://github.com/fidlabs/filecoin-tempo/commit/1dad52b13408f21cff8ed5e29450ef8265ced86c))

## [0.5.0](https://github.com/fidlabs/filecoin-tempo/compare/v0.4.0...v0.5.0) (2026-12-09)


### Features

* add SP details page ([#29](https://github.com/fidlabs/filecoin-tempo/issues/29)) ([8c56de1](https://github.com/fidlabs/filecoin-tempo/commit/8c56de1d0b1114250b64d1a1f9b44fb94d2b1cf8))


### Maintenance

* **deps-dev:** bump cross-spawn from 7.0.6 to 7.1.2 ([#26](https://github.com/fidlabs/filecoin-tempo/issues/26)) ([d1cafb3](https://github.com/fidlabs/filecoin-tempo/commit/d1cafb325ad63e8a96825d1bc1b744752a91575c))
* **deps:** bump minimatch, typescript-eslint and shadcn ([#27](https://github.com/fidlabs/filecoin-tempo/issues/27)) ([ff0c5da](https://github.com/fidlabs/filecoin-tempo/commit/ff0c5da82ea649e681bcebfa2328a44c7b0506ac))

## [0.4.0](https://github.com/fidlabs/filecoin-tempo/compare/v0.3.1...v0.4.0) (2026-12-02)


### Features

* **clients:** add clients tab ([#25](https://github.com/fidlabs/filecoin-tempo/issues/25)) ([40c7750](https://github.com/fidlabs/filecoin-tempo/commit/40c775060a2a5c98caa54ebb17a84f825af2474c))
* implement URL building utility and update fetch methods to use it ([#24](https://github.com/fidlabs/filecoin-tempo/issues/24)) ([b2841d2](https://github.com/fidlabs/filecoin-tempo/commit/b2841d27c27164dff0df666ac2c872083ebe336b))
* storage providers tab base ([#23](https://github.com/fidlabs/filecoin-tempo/issues/23)) ([5e420b9](https://github.com/fidlabs/filecoin-tempo/commit/5e420b9a0487c2485812c6c1133b515c3afea42a))


### CI

* add hyperion env for image build ([#21](https://github.com/fidlabs/filecoin-tempo/issues/21)) ([ed861c9](https://github.com/fidlabs/filecoin-tempo/commit/ed861c917a1119e0dd449dd2a8c1356037300a2f))

## [0.3.1](https://github.com/fidlabs/filecoin-tempo/compare/v0.3.0...v0.3.1) (2026-11-17)


### CI

* remove cache from ci workflow ([#19](https://github.com/fidlabs/filecoin-tempo/issues/19)) ([7b2b43e](https://github.com/fidlabs/filecoin-tempo/commit/7b2b43e20dd8cde80a5043a1b2f761141c4735cb))

## [0.3.0](https://github.com/fidlabs/filecoin-tempo/compare/v0.2.0...v0.3.0) (2026-11-17)


### Features

* adjust to fpv-indexer v2.0.0 ([#14](https://github.com/fidlabs/filecoin-tempo/issues/14)) ([cfa2387](https://github.com/fidlabs/filecoin-tempo/commit/cfa238777bc54e97c5bc0eadec429bde97a39ec6))

## [0.2.0](https://github.com/fidlabs/filecoin-tempo/compare/v0.1.1...v0.2.0) (2026-11-16)


### Features

* add FPV indexer network indicator ([#17](https://github.com/fidlabs/filecoin-tempo/issues/17)) ([c55e197](https://github.com/fidlabs/filecoin-tempo/commit/c55e1974ee1a75e435fed5969c94e5c3973402a1))


### CI

* Add release app to works with release-please action ([#11](https://github.com/fidlabs/filecoin-tempo/issues/11)) ([e1aa4be](https://github.com/fidlabs/filecoin-tempo/commit/e1aa4be68a8ff7a8a8e985dc8329dd1f176d90aa))


### Maintenance

* **deps-dev:** bump @hono/node-server from 2.1.5 to 2.1.8 ([#10](https://github.com/fidlabs/filecoin-tempo/issues/10)) ([ce56468](https://github.com/fidlabs/filecoin-tempo/commit/ce56468474eca3740d933385ed4493a5550b901c))
* **deps-dev:** bump hono from 4.13.13 to 4.13.19 ([#13](https://github.com/fidlabs/filecoin-tempo/issues/13)) ([b5110af](https://github.com/fidlabs/filecoin-tempo/commit/b5110af7ab8a5e063a40d04fd08b94531574e54f))
* **deps-dev:** bump systeminformation from 5.33.14 to 5.33.19 ([#7](https://github.com/fidlabs/filecoin-tempo/issues/7)) ([982e218](https://github.com/fidlabs/filecoin-tempo/commit/982e2187cf16374c5af053c21595745dbb52ffe3))
* **deps-dev:** bump undici from 7.30.0 to 7.30.1 ([#8](https://github.com/fidlabs/filecoin-tempo/issues/8)) ([fd92629](https://github.com/fidlabs/filecoin-tempo/commit/fd9262957304fcadc96abc165a84c154528f8f60))
* **deps:** bump fast-uri from 3.1.8 to 3.1.9 ([#9](https://github.com/fidlabs/filecoin-tempo/issues/9)) ([d78c8ba](https://github.com/fidlabs/filecoin-tempo/commit/d78c8ba2c57c23428c1e36bfa7e8692db5180bf0))
* **deps:** bump next from 16.4.2 to 16.4.6 ([#16](https://github.com/fidlabs/filecoin-tempo/issues/16)) ([8606932](https://github.com/fidlabs/filecoin-tempo/commit/860693275260c4cdab1a82cb0998ae952f4e30d3))
* **deps:** bump zod from 4.6.5 to 4.6.7 ([#15](https://github.com/fidlabs/filecoin-tempo/issues/15)) ([8c87b98](https://github.com/fidlabs/filecoin-tempo/commit/8c87b987efc670f8e8ad616a20c0c7c8c1f16c8f))

## [0.1.1](https://github.com/fidlabs/filecoin-tempo/compare/v0.1.0...v0.1.1) (2026-10-29)


### Bug Fixes

* quarter selection issues ([#5](https://github.com/fidlabs/filecoin-tempo/issues/5)) ([4b6bfb5](https://github.com/fidlabs/filecoin-tempo/commit/4b6bfb5e92f99e2e35f866a1d67ffa92451f8efb))

## [0.1.0](https://github.com/fidlabs/filecoin-tempo/compare/v0.0.1...v0.1.0) (2026-10-23)


### Features

* add Dockerfile for containerization ([04118f0](https://github.com/fidlabs/filecoin-tempo/commit/04118f07f797dbbb7338fba5a833dc46e2cdfcd1))
* initial ui ([5fa37be](https://github.com/fidlabs/filecoin-tempo/commit/5fa37be1a4a33b20224f6e2ef1a3999c69544b42))


### CI

* add release and PR image builds with staging deployment ([#3](https://github.com/fidlabs/filecoin-tempo/issues/3)) ([ff42160](https://github.com/fidlabs/filecoin-tempo/commit/ff421606181a6c15a4145482ae6ffebfb5caa10c))
