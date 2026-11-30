# Foods & Drinks · 可复用网站素材库

来源：Ying 提供的真实料理与饮品照片。Downloads 中的原始照片保持不变，P08 已按要求排除。

- `drinks/coffee/`：7 张咖啡、茶饮素材及提拉米苏拿铁透明素材；`drinks/cocktails/`：3 张鸡尾酒素材。
- `cooking/`：25 张料理素材。早餐照片通过 manifest 的 collections 同时归入饮品和料理，文件只存一份。
- 共35张照片，保留已有83个网页文件；新增另外5款饮品的透明图和P07正向照片，共91个WebP。7款饮品小票统一使用透明素材；P07提拉米苏与P14鸡尾酒均有正向编辑版本。16张已确认内容，其中P15与P13同款、P17是P23的外带杯备用图；页面使用14张，其余名称留空待补。
- `*-original.webp` 是原照网页编码，`*-thumb.webp` 是缩略图，`*-edited.webp` 是 AI 辅助轻修版。所有 WebP 去除原照 EXIF。
- P12透明版来自已确认预览：`drinks/coffee/p12-cutout.webp` 用于小票；原生 PNG 和来源记录保存在 `drinks/coffee/source/`。详情展示真实照片。
- `manifest.json` 保存原文件、SHA、名称/说明、类别、尺寸和编辑信息；`editing-records.json` 保留原始编辑提示词。P04已按最新确认修正为抹茶椰子水；P13柚见薄荷、P14椰风菠影，P15同P13仅作备用。
- `catalog.mjs` 由 `python scripts/prepare-personal-catalog.py` 生成，只输出已命名且去重的照片网页数据；未命名素材不会自动进入内容。

本轮已获准接入本地网站，尚未发布。人物插画不在本素材库内，也未重新生成或修改。

饮品展示约定：小票一律用透明去背景版本，完整照片用于详情，不能只给第一款去背景。原生PNG、完整提示词及来源SHA保存在各分类的source目录中；原照网页副本保持不变。

2026-11-29补充：草莓抹茶拿铁以玻璃杯P23为主展示，外带杯P17留在素材库备用，不重复占用小票。两者均有透明WebP、原生PNG和完整提示词/来源记录（`drinks/coffee/source/p23-cutout.source.json`、`p17-cutout.source.json`）。鸡尾酒P13/P14的小票品牌为“Ying's Bar”；咖啡/抹茶保持Ying’s Café。
