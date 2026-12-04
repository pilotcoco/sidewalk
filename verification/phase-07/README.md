# PHASE 07 Verification

日期：2026-12-02。最终结论、主要文件与边界见 [FINAL_ACCEPTANCE](../../docs/FINAL_ACCEPTANCE.md)。`results.json` 保存实际浏览器 DOM / UI 采样；截图均来自实际本地预览，没有合成界面。

## 场景

- `hero.*`：17 图 / 六映射、缩放旋转、向上还原、精确 CTA、固定目录。
- `stores`：六家首页各 6 件，六独立页各 8 件，56px 带、0 图片重叠、四列行内详情切换/关闭。
- `widths`：480 / 640 / 687 / 1024 / 1100 / 1101 / 1280 / 1440 / 1920；两列/四列断点与选择保留。小于 640 为最小画布横向浏览，不能误判为零溢出要求。
- `narrowHero`、`narrowStores`、`shortWindow`、`homeWidths`：sticky 左栏交接、六店窄窗口、短窗口少量访客、标准 1:8:1。
- `keyboard`、`commerce`、`avatar`：Skip、抽屉 focus trap、快捷加购 / 缺货、金额与数量、收藏 / 品类直达、刷新 / 换装、方向 / idle、横向键盘 / 离开。
- `roundTrip`：保留旧 Skip hash 的实际失败（y=80）；修复后 correctedBefore / correctedBack 均 y=2133。新 Skip 不再添加 hash。
- `images`：6 秒慢图前后几何一致；缺图 fallback / alt / 详情可用。
- `reduced`：用独立 QA 服务器映射生产文件的媒体条件，测试真实同一分支。初始 CTA 在精确终点隐藏目录的失败保留于 street，修复后结果在 correctedStreet。不是实际改动 OS 设置。
- `replacement`：只改商品图片数据的实际演示，以及恢复原始路径 / alt 后结果。
- `finalProduction`、`finalLocalPreview`：正常生产 / 开发预览，原图、有效直达、空测试状态、无新鲜 warning/error。

横向陈列 helper 首次自动滚动到按钮，因此不能假定起点为 0；明确复测 20% / 02 → 40% / 03 的数据在 carouselBeforeArrow / carouselSettled。正常与缺图注入的日志结论分开，不把预期 404 算成产品运行异常。

## 截图

- `hero-initial.jpg`、`hero-gathering.jpg`、`hero-street.jpg`：Hero 三个实际状态。
- `home-*.jpg` / `store-*.jpg`：六家首页与独立页。
- `narrow-*.jpg`：687px 详情及代表品牌。
- `bag-cross-brand.jpg`：$370 示例购物袋。
- `slow-image-pending.jpg`、`missing-image-fallback.jpg`：异常素材中的稳定尺寸。
- `reduced-motion-carousel.jpg`：原生横向且无动画。
- `asset-replacement-check.jpg`：临时合法图片路径 / alt 替换，随后按字节恢复商品 JSON、移除自己创建的临时图。
- `final-desktop.jpg`、`final-street.jpg`：最终日常预览及可见紧凑操作带。

## 复现

根目录 `npm run check`（37 tests / 7 files）与 `npm run build` 均通过。可运行 `node scripts/qa-preview.mjs`，顺序访问 127.0.0.1:5174 的 `?qa=normal|slow|missing|reduced`；工具仅本机、静态 dist、不会写源文件/浏览器存储。正常产品不含这些 profile。

本次 5174 临时服务与测试页已关闭。所有本次新增 SKU / 收藏均通过 UI 清理；没有清空用户存储。5173 日常服务继续运行，停在 Hero，Bag(0)/Wishlist 空与默认穿搭。正式角色参考、真实图片/规格与交易服务边界见最终文档。
