# Changelog

## [2.0.2](https://github.com/gravity-ui/table/compare/v2.0.1...v2.0.2) (2026-12-08)


### Bug Fixes

* **BaseTable:** align sort indicators with the first header line ([#196](https://github.com/gravity-ui/table/issues/196)) ([111f38b](https://github.com/gravity-ui/table/commit/111f38b7583be57bbc82a469fdb95d9bf7aaae7d))
* **Table:** make cell styles independent of CSS import order ([#195](https://github.com/gravity-ui/table/issues/195)) ([a8b1dee](https://github.com/gravity-ui/table/commit/a8b1dee11132a3109aad3727fedeea883117e602))

## [2.0.1](https://github.com/gravity-ui/table/compare/v2.0.0...v2.0.1) (2026-12-03)


### Bug Fixes

* configure trusted publishing ([#193](https://github.com/gravity-ui/table/issues/193)) ([082f931](https://github.com/gravity-ui/table/commit/082f931e18c1cdb418a39ab617bbe1e4389f9d3e))

## [2.0.0](https://github.com/gravity-ui/table/compare/v1.26.0...v2.0.0) (2026-11-09)


### ⚠ BREAKING CHANGES

* migrate to UIKit 8 and update dependencies ([#190](https://github.com/gravity-ui/table/issues/190))

## [1.26.0](https://github.com/gravity-ui/table/compare/v1.25.0...v1.26.0) (2026-11-09)


### Features

* **TableSettings:** remove dividers between flat columns ([#189](https://github.com/gravity-ui/table/issues/189)) ([95cb818](https://github.com/gravity-ui/table/commit/95cb818df6f89e6f360448aa96902b585a1fa76d))

## [1.25.0](https://github.com/gravity-ui/table/compare/v1.24.0...v1.25.0) (2026-11-03)


### Features

* **TableSettings:** reset to initial settings ([#180](https://github.com/gravity-ui/table/issues/180)) ([09aee4e](https://github.com/gravity-ui/table/commit/09aee4e0af73d7c72b4d8a7ae85876607cd274a3))

## [1.24.0](https://github.com/gravity-ui/table/compare/v1.23.0...v1.24.0) (2026-10-26)


### Features

* adds ability to recalculate columns sizes on its amount change ([875b0bb](https://github.com/gravity-ui/table/commit/875b0bb159776e04703a0d7c1e3171250e2f05df))
* **Table:** Add ability to recalculate column sizes on unmount ([#185](https://github.com/gravity-ui/table/issues/185)) ([875b0bb](https://github.com/gravity-ui/table/commit/875b0bb159776e04703a0d7c1e3171250e2f05df))

## [1.23.0](https://github.com/gravity-ui/table/compare/v1.22.0...v1.23.0) (2026-10-19)


### Features

* support keyboard row reordering and accessibility ([#183](https://github.com/gravity-ui/table/issues/183)) ([01dd188](https://github.com/gravity-ui/table/commit/01dd188d62f69847db15964353df88b46fa34628))

## [1.22.0](https://github.com/gravity-ui/table/compare/v1.21.2...v1.22.0) (2026-10-13)


### Features

* add column-aware row overscan helper ([#181](https://github.com/gravity-ui/table/issues/181)) ([9ca6a66](https://github.com/gravity-ui/table/commit/9ca6a6637ccc49a544c6f3c757d1693c359e589e))

## [1.21.2](https://github.com/gravity-ui/table/compare/v1.21.1...v1.21.2) (2026-09-29)


### Bug Fixes

* **useColumnsAutoSize:** commit measurement content synchronously ([#178](https://github.com/gravity-ui/table/issues/178)) ([36df406](https://github.com/gravity-ui/table/commit/36df406bba65ed93c276c3ecfa0bd4c02ba29cb4))

## [1.21.1](https://github.com/gravity-ui/table/compare/v1.21.0...v1.21.1) (2026-09-10)


### Bug Fixes

* **BaseTable:** adaptive row virtualization improvements ([#175](https://github.com/gravity-ui/table/issues/175)) ([9aea7e3](https://github.com/gravity-ui/table/commit/9aea7e33cfed26f3842dec71b46e16feea7480f3))

## [1.21.0](https://github.com/gravity-ui/table/compare/v1.20.2...v1.21.0) (2026-09-08)


### Features

* **BaseTable:** table optimization and adaptive row virtualization ([#173](https://github.com/gravity-ui/table/issues/173)) ([e858105](https://github.com/gravity-ui/table/commit/e85810547ba573ff2d9c09b13ed43a10f3de0628))

## [1.20.2](https://github.com/gravity-ui/table/compare/v1.20.1...v1.20.2) (2026-08-20)


### Bug Fixes

* remove dnd-kit from simple table bundle ([#171](https://github.com/gravity-ui/table/issues/171)) ([4b81d94](https://github.com/gravity-ui/table/commit/4b81d943d54c948e8224532506d22ba8f5b3bb8e))

## [1.20.1](https://github.com/gravity-ui/table/compare/v1.20.0...v1.20.1) (2026-08-07)


### Bug Fixes

* **TableDndRoot:** improve column drag mechanics ([#169](https://github.com/gravity-ui/table/issues/169)) ([219c66a](https://github.com/gravity-ui/table/commit/219c66a9f24b065e7971e18829bd4880dcc6cb2d))

## [1.20.0](https://github.com/gravity-ui/table/compare/v1.19.0...v1.20.0) (2026-07-30)


### Features

* **BaseTable:** drag without drag handle ([#167](https://github.com/gravity-ui/table/issues/167)) ([3d49236](https://github.com/gravity-ui/table/commit/3d492364ddc3c3105f259ce61dfb8a061585bd92))

## [1.19.0](https://github.com/gravity-ui/table/compare/v1.18.1...v1.19.0) (2026-07-28)


### Features

* **RowActions:** widen TableAction.text from string to ReactNode ([#165](https://github.com/gravity-ui/table/issues/165)) ([d71a1a7](https://github.com/gravity-ui/table/commit/d71a1a713547d907acecdd3277bb906c68a75d80))

## [1.18.1](https://github.com/gravity-ui/table/compare/v1.18.0...v1.18.1) (2026-07-22)


### Bug Fixes

* **ColumnReorderingProvider:** support using both row and column reordering ([#158](https://github.com/gravity-ui/table/issues/158)) ([5fb6c2d](https://github.com/gravity-ui/table/commit/5fb6c2ddb74fef6bbce4bc79a51082ef976a672b))

## [1.18.0](https://github.com/gravity-ui/table/compare/v1.17.0...v1.18.0) (2026-07-21)


### Features

* adds ability to recalculate columns sizes on its amount change ([#163](https://github.com/gravity-ui/table/issues/163)) ([fd55464](https://github.com/gravity-ui/table/commit/fd55464d59150ede3b8764e20bc31a667be85cbb))


### Bug Fixes

* **RowActions:** clip menu content to popup border radius ([#161](https://github.com/gravity-ui/table/issues/161)) ([309879d](https://github.com/gravity-ui/table/commit/309879da70f7c84e7f8095d7989cca706a1570ef))

## [1.17.0](https://github.com/gravity-ui/table/compare/v1.16.0...v1.17.0) (2026-07-16)


### Features

* improve agent docs ([#159](https://github.com/gravity-ui/table/issues/159)) ([1388776](https://github.com/gravity-ui/table/commit/13887764162507d192b43234e0b1409227e6d9d2))

## [1.16.0](https://github.com/gravity-ui/table/compare/v1.15.3...v1.16.0) (2026-07-06)


### Features

* **BaseTable:** add column reordering feature ([#155](https://github.com/gravity-ui/table/issues/155)) ([8755177](https://github.com/gravity-ui/table/commit/8755177ae183c468c4d861905b01861efdb3a3e4))
* **BaseTable:** add qa prop ([#152](https://github.com/gravity-ui/table/issues/152)) ([1b110a5](https://github.com/gravity-ui/table/commit/1b110a57bf10ad2d5dcc333074e5ad9f117e3a0a))
* **useColumnsAutoSize:** add possibility to not recalc column widths on data change ([#156](https://github.com/gravity-ui/table/issues/156)) ([13c5639](https://github.com/gravity-ui/table/commit/13c5639ce171e86fd893c1d1d82007c09433c71e))


### Bug Fixes

* **selectionColumn:** exclude disabled rows from selection ([#151](https://github.com/gravity-ui/table/issues/151)) ([641ef9d](https://github.com/gravity-ui/table/commit/641ef9d45fa2008d8055d563dcc8d9974aaeb1bf))
* **useColumnsAutoSize:** support React 17 by lazy-loading react-dom/client ([#154](https://github.com/gravity-ui/table/issues/154)) ([70f9996](https://github.com/gravity-ui/table/commit/70f999637047c5495feffa18459a8a81d6fe01ec))

## [1.15.3](https://github.com/gravity-ui/table/compare/v1.15.2...v1.15.3) (2026-04-02)


### Bug Fixes

* added export useRowSelectionFixedHandler ([#144](https://github.com/gravity-ui/table/issues/144)) ([39546d4](https://github.com/gravity-ui/table/commit/39546d4a179b0a5ff1c67f2c3b90478db5900253))

## [1.15.2](https://github.com/gravity-ui/table/compare/v1.15.1...v1.15.2) (2026-01-29)


### Bug Fixes

* use getFilteredRowModel when filtering is enabled ([#141](https://github.com/gravity-ui/table/issues/141)) ([7aeff2a](https://github.com/gravity-ui/table/commit/7aeff2ab0eb582a957ae6c2de68f451ca6747375))

## [1.15.1](https://github.com/gravity-ui/table/compare/v1.15.0...v1.15.1) (2026-01-16)


### Bug Fixes

* **BaseRow:** do not trigger row click event handler for selection events ([#136](https://github.com/gravity-ui/table/issues/136)) ([9bff751](https://github.com/gravity-ui/table/commit/9bff7517c32d2449401b51b575517b9ed636163e))

## [1.15.0](https://github.com/gravity-ui/table/compare/v1.14.0...v1.15.0) (2026-01-12)


### Features

* **docs:** add TableColumnSetup migration to the migration guide ([#133](https://github.com/gravity-ui/table/issues/133)) ([b6c6ee8](https://github.com/gravity-ui/table/commit/b6c6ee8d8dd2ec45588c8e27f89a9ae2f3cb3916))


### Bug Fixes

* **useColumnsAutoSize:** use rows ids as dependency at effect ([#135](https://github.com/gravity-ui/table/issues/135)) ([3585453](https://github.com/gravity-ui/table/commit/35854535bc9dc8ab7e35d22eb538afaaf8a23060))

## [1.14.0](https://github.com/gravity-ui/table/compare/v1.13.0...v1.14.0) (2025-11-25)


### Features

* added useRowSelectionFixedHandler ([#128](https://github.com/gravity-ui/table/issues/128)) ([39ebd4d](https://github.com/gravity-ui/table/commit/39ebd4de7a8401a726db5456c7bd15d9e808c2cb))

## [1.13.0](https://github.com/gravity-ui/table/compare/v1.12.0...v1.13.0) (2025-10-13)


### Features

* **BaseTable:** add ranged selection functionality to selection column ([#126](https://github.com/gravity-ui/table/issues/126)) ([3678a33](https://github.com/gravity-ui/table/commit/3678a33d3b60b6edb351f8d0894541d01637a9da))

## [1.12.0](https://github.com/gravity-ui/table/compare/v1.11.2...v1.12.0) (2025-07-29)


### Features

* **SortIndicator:** add tooltip ([#123](https://github.com/gravity-ui/table/issues/123)) ([62170f9](https://github.com/gravity-ui/table/commit/62170f968d6f564e9f42218ddee4b07106ee8190))

## [1.11.2](https://github.com/gravity-ui/table/compare/v1.11.1...v1.11.2) (2025-07-22)


### Bug Fixes

* add .js extension to lodash imports ([#120](https://github.com/gravity-ui/table/issues/120)) ([3a54cf1](https://github.com/gravity-ui/table/commit/3a54cf1d5116c858d067d56fd607a6ad922d2238))

## [1.11.1](https://github.com/gravity-ui/table/compare/v1.11.0...v1.11.1) (2025-07-11)


### Bug Fixes

* add lodash to package.json ([#117](https://github.com/gravity-ui/table/issues/117)) ([846b8e6](https://github.com/gravity-ui/table/commit/846b8e64e7e7558b016170185aace9d755e31f20))

## [1.11.0](https://github.com/gravity-ui/table/compare/v1.10.1...v1.11.0) (2025-07-10)


### Features

* add exports for expanding types and components ([#108](https://github.com/gravity-ui/table/issues/108)) ([b3e9c7e](https://github.com/gravity-ui/table/commit/b3e9c7e6c9bc03c09460bcca9c904e2be7997cb8))
* add search for table column settings ([#107](https://github.com/gravity-ui/table/issues/107)) ([8a6cef6](https://github.com/gravity-ui/table/commit/8a6cef6408d2c6f76600c3cebb28bdb73fd76025))
* added experimental row link component ([#106](https://github.com/gravity-ui/table/issues/106)) ([346fc7c](https://github.com/gravity-ui/table/commit/346fc7cbd0569d6c34edcbd2a8e6a1a785bb583c))
* **TableSettings:** move drag icon to the right ([#113](https://github.com/gravity-ui/table/issues/113)) ([1a91d8d](https://github.com/gravity-ui/table/commit/1a91d8d307c4cc0adfb0a8e98ee72b33f3d48211))
* **useColumnsAutoSize:** add an experimental hook for calculating the columns widths ([#116](https://github.com/gravity-ui/table/issues/116)) ([404c8a6](https://github.com/gravity-ui/table/commit/404c8a6a900819f479aa9f1908ad65cd35f8b11d))

## [1.10.1](https://github.com/gravity-ui/table/compare/v1.10.0...v1.10.1) (2025-04-25)


### Bug Fixes

* speed-up getInitialOrderItems ([4f0660f](https://github.com/gravity-ui/table/commit/4f0660f2c8c6c4e116a6c6555246a1ef11ab5b5a))

## [1.10.0](https://github.com/gravity-ui/table/compare/v1.9.0...v1.10.0) (2025-04-08)


### Features

* implement nesting styles ([bcc27c0](https://github.com/gravity-ui/table/commit/bcc27c08502a793f6b5b976a625ec8877e1494fd))

## [1.9.0](https://github.com/gravity-ui/table/compare/v1.8.0...v1.9.0) (2025-02-05)


### Features

* prepare for uikit 7 and update dependencies ([#95](https://github.com/gravity-ui/table/issues/95)) ([fefd3b0](https://github.com/gravity-ui/table/commit/fefd3b08907c8e6dea998196ecfe6323d66ae972))
* update uikit ([#99](https://github.com/gravity-ui/table/issues/99)) ([bb92df6](https://github.com/gravity-ui/table/commit/bb92df6b6ef3ea723df12549801e46759a42f16f))


### Bug Fixes

* optimize getAriaRowIndexMap performance ([#98](https://github.com/gravity-ui/table/issues/98)) ([80212a1](https://github.com/gravity-ui/table/commit/80212a1c9f3d71efe8b537da8c9ea6ecfd768604))

## [1.8.0](https://github.com/gravity-ui/table/compare/v1.7.0...v1.8.0) (2025-01-21)


### Features

* **Table:** add hover styles for interactive rows ([#93](https://github.com/gravity-ui/table/issues/93)) ([371d444](https://github.com/gravity-ui/table/commit/371d44449091dc786fd249c53c05b81d6dda0ae8))
* **Table:** add vertical alignment ([#91](https://github.com/gravity-ui/table/issues/91)) ([c301252](https://github.com/gravity-ui/table/commit/c3012522405c9b595a92d7dc966c9addd7bf275c))

## [1.7.0](https://github.com/gravity-ui/table/compare/v1.6.2...v1.7.0) (2024-11-15)


### Features

* **Table:** remove bottom border from last row ([#88](https://github.com/gravity-ui/table/issues/88)) ([30e73b5](https://github.com/gravity-ui/table/commit/30e73b576c176d6c26c3ab99b31783f1a137ac50))

## [1.6.2](https://github.com/gravity-ui/table/compare/v1.6.1...v1.6.2) (2024-11-14)


### Bug Fixes

* **Table:** export sortable list ([#86](https://github.com/gravity-ui/table/issues/86)) ([96622be](https://github.com/gravity-ui/table/commit/96622be71734be7a8f85f62548a6affe750dd547))

## [1.6.1](https://github.com/gravity-ui/table/compare/v1.6.0...v1.6.1) (2024-11-06)


### Bug Fixes

* update exported types from package.json ([#84](https://github.com/gravity-ui/table/issues/84)) ([9415601](https://github.com/gravity-ui/table/commit/9415601deb5524ff301e0d9ed69fcec980566696))

## [1.6.0](https://github.com/gravity-ui/table/compare/v1.5.0...v1.6.0) (2024-11-06)


### Features

* reexport tanstack ([#81](https://github.com/gravity-ui/table/issues/81)) ([e458d63](https://github.com/gravity-ui/table/commit/e458d637bfd22ce9c9cd6d5de142a131d625213a))

## [1.5.0](https://github.com/gravity-ui/table/compare/v1.4.0...v1.5.0) (2024-10-31)


### Features

* **BaseTable:** add footer rendering customization and stop rendering emptyContent if not passed ([#79](https://github.com/gravity-ui/table/issues/79)) ([b787387](https://github.com/gravity-ui/table/commit/b7873870596ce9069987a91b76591ae744d12c89))

## [1.4.0](https://github.com/gravity-ui/table/compare/v1.3.1...v1.4.0) (2024-10-28)


### Features

* **BaseTable:** add renderHeaderCellContent prop ([#77](https://github.com/gravity-ui/table/issues/77)) ([2ce2bce](https://github.com/gravity-ui/table/commit/2ce2bced878dd57c751a4affbf6947bca04fd6d4))
* **TableSettings:** add options for compatibility with other features ([#74](https://github.com/gravity-ui/table/issues/74)) ([2d2f4d0](https://github.com/gravity-ui/table/commit/2d2f4d092dcdb1051367b47bfaeb0c14e3a45b31))

## [1.3.1](https://github.com/gravity-ui/table/compare/v1.3.0...v1.3.1) (2024-10-23)


### Bug Fixes

* **Table:** export actions types ([#75](https://github.com/gravity-ui/table/issues/75)) ([88ec66d](https://github.com/gravity-ui/table/commit/88ec66d9e0c4c27b0df598556be8243a6185b9a0))

## [1.3.0](https://github.com/gravity-ui/table/compare/v1.2.5...v1.3.0) (2024-10-22)


### Features

* **Table:** table actions column added ([#61](https://github.com/gravity-ui/table/issues/61)) ([9ff4a42](https://github.com/gravity-ui/table/commit/9ff4a426b745e1e21afe472fb47d611936f60db0))

## [1.2.5](https://github.com/gravity-ui/table/compare/v1.2.4...v1.2.5) (2024-10-09)


### Bug Fixes

* **TableSettings:** export additional types ([#69](https://github.com/gravity-ui/table/issues/69)) ([ab84ec1](https://github.com/gravity-ui/table/commit/ab84ec1168fea3c19dce257f27911658d055d27f))

## [1.2.4](https://github.com/gravity-ui/table/compare/v1.2.3...v1.2.4) (2024-10-09)


### Bug Fixes

* **BaseTable:** fix virtual rows positioning when reordering or sorting rows ([#71](https://github.com/gravity-ui/table/issues/71)) ([ab0f936](https://github.com/gravity-ui/table/commit/ab0f936025d75802ee768a5a562f25a62e392e63))
* **TableSettings:** popover actions background in dark theme ([#68](https://github.com/gravity-ui/table/issues/68)) ([7b95f62](https://github.com/gravity-ui/table/commit/7b95f62eea7c780085373c20c130600bce354f32))

## [1.2.3](https://github.com/gravity-ui/table/compare/v1.2.2...v1.2.3) (2024-10-04)


### Bug Fixes

* **BaseTable:** pass getIsCustomRow, groupHeaderClassName and renderCustomRowContent into BaseRow ([#66](https://github.com/gravity-ui/table/issues/66)) ([28bf6d2](https://github.com/gravity-ui/table/commit/28bf6d28d0e65980ed4a645b9fea2301d5b0baec))
* **BaseTable:** take offset into account when virtualizing ([#65](https://github.com/gravity-ui/table/issues/65)) ([af52206](https://github.com/gravity-ui/table/commit/af522063b975428079d61e4a2fa1f260f49ddabd))

## [1.2.2](https://github.com/gravity-ui/table/compare/v1.2.1...v1.2.2) (2024-10-02)


### Bug Fixes

* **TableSettings:** group ordering state initializing ([#63](https://github.com/gravity-ui/table/issues/63)) ([e9a6ec1](https://github.com/gravity-ui/table/commit/e9a6ec12e0df86169270c2087b19eded8e0fcb51))

## [1.2.1](https://github.com/gravity-ui/table/compare/v1.2.0...v1.2.1) (2024-09-30)


### Bug Fixes

* **Table:** fix settings column size ([#59](https://github.com/gravity-ui/table/issues/59)) ([8d506a9](https://github.com/gravity-ui/table/commit/8d506a9f7f7dfe124906b9548bdfbe9ed3d08d08))

## [1.2.0](https://github.com/gravity-ui/table/compare/v1.1.0...v1.2.0) (2024-09-26)


### Features

* **Table:** table settings component added ([#51](https://github.com/gravity-ui/table/issues/51)) ([8936fe1](https://github.com/gravity-ui/table/commit/8936fe1036379967264651984d814403c349b706))

## [1.1.0](https://github.com/gravity-ui/table/compare/v1.0.0...v1.1.0) (2024-09-25)


### Features

* **Table:** styled SortIndicator added ([#49](https://github.com/gravity-ui/table/issues/49)) ([d4e7d82](https://github.com/gravity-ui/table/commit/d4e7d823f102c9e77e8520b502495a80a1db37c0))
* **Table:** styled SortIndicator export added ([#53](https://github.com/gravity-ui/table/issues/53)) ([39b5709](https://github.com/gravity-ui/table/commit/39b5709b19263cbe3af17a98072abb5ea201cd4d))
* **Table:** table size supported ([#50](https://github.com/gravity-ui/table/issues/50)) ([50e7778](https://github.com/gravity-ui/table/commit/50e7778ce7be93360ba9cff69651844f6f0308f6))


### Bug Fixes

* **BaseHeaderCell:** sorting on resize fixed ([#55](https://github.com/gravity-ui/table/issues/55)) ([716a45b](https://github.com/gravity-ui/table/commit/716a45bf52c80175d77fcbc16bbdc29a1b93a086))

## [1.0.0](https://github.com/gravity-ui/table/compare/v0.9.0...v1.0.0) (2024-09-12)


### chore

* release 1.0.0 ([39e558b](https://github.com/gravity-ui/table/commit/39e558b4db4631a149d8a9c84726800aa42fd096))

## [0.9.0](https://github.com/gravity-ui/table/compare/v0.8.1...v0.9.0) (2024-09-12)


### Features

* **BaseTable:** improve base table styles ([#45](https://github.com/gravity-ui/table/issues/45)) ([f43d9ce](https://github.com/gravity-ui/table/commit/f43d9ce21a6469973c840880004f171802b8414a))
* **Table:** drag column added ([#43](https://github.com/gravity-ui/table/issues/43)) ([2c47d99](https://github.com/gravity-ui/table/commit/2c47d99691746c1cc117e4a8d8d789709d34c2dc))
* **Table:** selection column added ([#41](https://github.com/gravity-ui/table/issues/41)) ([951b48c](https://github.com/gravity-ui/table/commit/951b48cc478d7cf4c9a699957c868a435e17ad45))


### Bug Fixes

* **BaseTable:** calc aria-rowindex fixed ([#47](https://github.com/gravity-ui/table/issues/47)) ([5216d52](https://github.com/gravity-ui/table/commit/5216d52dbc0cf2697f046e2fe9bf61cac9923a7d))

## [0.8.1](https://github.com/gravity-ui/table/compare/v0.8.0...v0.8.1) (2024-09-11)


### Bug Fixes

* **BaseTable:** do not pass table prop as row html attribute, move some inline styles to css ([#39](https://github.com/gravity-ui/table/issues/39)) ([634a28e](https://github.com/gravity-ui/table/commit/634a28ed0c38683fde25feb13fba4da8080f58dd))

## [0.8.0](https://github.com/gravity-ui/table/compare/v0.7.1...v0.8.0) (2024-09-10)


### Features

* **BaseTable:** additional properties for classNames and attributes customization ([#36](https://github.com/gravity-ui/table/issues/36)) ([33db774](https://github.com/gravity-ui/table/commit/33db774a4d25b5901dfa0136d8d56d09d5089a9a))
* **BaseTable:** remove withTableReorder hoc ([#38](https://github.com/gravity-ui/table/issues/38)) ([b672d8d](https://github.com/gravity-ui/table/commit/b672d8d77d9fafccc59a6e8b52b8653d4ddf6ddf))

## [0.7.1](https://github.com/gravity-ui/table/compare/v0.7.0...v0.7.1) (2024-09-09)


### Bug Fixes

* **BaseTable:** do not import dnd-kit if reordering is not used ([#34](https://github.com/gravity-ui/table/issues/34)) ([31ef94d](https://github.com/gravity-ui/table/commit/31ef94d52f47cdd369f5391a103bb2d15d584b50))

## [0.7.0](https://github.com/gravity-ui/table/compare/v0.6.0...v0.7.0) (2024-09-06)


### Features

* **BaseTable:** aria-(multiselectable,selected) support added ([#33](https://github.com/gravity-ui/table/issues/33)) ([fa5c464](https://github.com/gravity-ui/table/commit/fa5c464c08fa32009832107473aa9194436f36e3))
* **BaseTable:** custom empty content support added ([#31](https://github.com/gravity-ui/table/issues/31)) ([b92ee11](https://github.com/gravity-ui/table/commit/b92ee11a5481e2cc9ffe8d1dc95ad965719b82ea))
* rename table components to Base* prefix ([#29](https://github.com/gravity-ui/table/issues/29)) ([aab6643](https://github.com/gravity-ui/table/commit/aab6643467bbaa55a7b463bd548851ab49470b75))
* **Table:** base border/font design ([#32](https://github.com/gravity-ui/table/issues/32)) ([ec55971](https://github.com/gravity-ui/table/commit/ec559716b2b32637457ef2fcfbf20f147fef416a))

## [0.6.0](https://github.com/gravity-ui/table/compare/v0.5.0...v0.6.0) (2024-08-16)


### Features

* **Table:** aria-(colcount,colindex,rowcount,rowindex) support added ([#24](https://github.com/gravity-ui/table/issues/24)) ([e07d74a](https://github.com/gravity-ui/table/commit/e07d74a837579183734cb6bd54d7341ae261c075))
* **Table:** aria-sort support added ([#26](https://github.com/gravity-ui/table/issues/26)) ([81987fe](https://github.com/gravity-ui/table/commit/81987fe5ba524e8af1d036f94c4898d083b244ad))
* **Table:** attributes customization ([#27](https://github.com/gravity-ui/table/issues/27)) ([018dd18](https://github.com/gravity-ui/table/commit/018dd188d06dbb7399660d814ee295d4ca0dcfe6))

## [0.5.0](https://github.com/gravity-ui/table/compare/v0.4.0...v0.5.0) (2024-07-29)


### Features

* **Table:** some classNames functions support added ([#23](https://github.com/gravity-ui/table/issues/23)) ([f23aa92](https://github.com/gravity-ui/table/commit/f23aa92943ffa279c18bd70e5380a892b4327f39))

## [0.4.0](https://github.com/gravity-ui/table/compare/v0.3.0...v0.4.0) (2024-07-24)


### Features

* **Table:** footer ([#22](https://github.com/gravity-ui/table/issues/22)) ([484954c](https://github.com/gravity-ui/table/commit/484954c5baa636b4eebb3ce7db9624fe3f397ec7))
* **Table:** get rid of gravity usage in the base table ([#17](https://github.com/gravity-ui/table/issues/17)) ([431d5de](https://github.com/gravity-ui/table/commit/431d5de9be8489afaaa75c21ddb2180a8d6dc913))
* **Table:** remove cell-content ([#15](https://github.com/gravity-ui/table/issues/15)) ([51a84c5](https://github.com/gravity-ui/table/commit/51a84c5b1bbcc3203e7998a2d6139d51b689ddfb))
* **Table:** rework render props ([#21](https://github.com/gravity-ui/table/issues/21)) ([3360374](https://github.com/gravity-ui/table/commit/3360374e7182863ca797cd641436eee62ee34111))
* **Table:** sticky header support added ([#18](https://github.com/gravity-ui/table/issues/18)) ([a87a5d9](https://github.com/gravity-ui/table/commit/a87a5d9efbb275a057334bb99372352f294f0e37))

## [0.3.0](https://github.com/gravity-ui/table/compare/v0.2.1...v0.3.0) (2024-07-15)


### Features

* **Table:** column pinning support enabled ([#11](https://github.com/gravity-ui/table/issues/11)) ([9146096](https://github.com/gravity-ui/table/commit/9146096db5f81e812af183c76db78c51c4a87f18))

## [0.2.1](https://github.com/gravity-ui/table/compare/v0.2.0...v0.2.1) (2024-07-15)


### Bug Fixes

* **Table:** missing prop rowVirtualizer for row measuring ([#12](https://github.com/gravity-ui/table/issues/12)) ([56290d5](https://github.com/gravity-ui/table/commit/56290d553bf52d01f6259d71c1e9063542b6ca2c))

## [0.2.0](https://github.com/gravity-ui/table/compare/v0.1.1...v0.2.0) (2024-07-11)


### Features

* **Table:** pass table and rowVirtualizer instances instead of options and hoc ([#9](https://github.com/gravity-ui/table/issues/9)) ([8b52702](https://github.com/gravity-ui/table/commit/8b527024430d7619ed83eb2a4a0ff1f4bfbba469))

## [0.1.1](https://github.com/gravity-ui/table/compare/v0.1.0...v0.1.1) (2024-07-01)


### Bug Fixes

* **Table:** fix drag when virtualization enabled ([#7](https://github.com/gravity-ui/table/issues/7)) ([cf86ba2](https://github.com/gravity-ui/table/commit/cf86ba26557f44d5978eaf60bc355301f38449a7))

## [0.1.0](https://github.com/gravity-ui/table/compare/v0.0.1...v0.1.0) (2024-07-01)


### Features

* **HeaderCell:** add header groupping possibility ([#5](https://github.com/gravity-ui/table/issues/5)) ([56466ff](https://github.com/gravity-ui/table/commit/56466ffaf3b8df8c5a922d7807518249a4a1a7b9))

## 0.0.1 (2024-05-21)


### chore

* release 0.0.1 ([857f1b1](https://github.com/gravity-ui/table/commit/857f1b1718d487223a3de35d86da0aa7cc87ea39))
