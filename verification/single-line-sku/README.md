# 单行 SKU 与第三节留白

- 单行：左颜色、右尺码，浮层高 44.8px，为原 56px 的 80%；背景保持白色 85% 不透明度。
- Between Reeds 首页节左右 padding 从 5% 改为 2.5%，901px 下约 36.04px 变 18.02px，其余章节留白不变。
- 901px 首页 72 张/店内 12 张、640px 和 1440px 首页 72 张均验证两组选项不重叠、不越界。
- TypeScript 与生产构建通过，无 console warning/error，无购买、试穿或收藏操作；视口与日常滚动位置恢复。
- single-row-and-half-gutter.jpg 为实际浏览器截图，results.json 为几何测量结果。
