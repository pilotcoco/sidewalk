# 房屋 Hero 与统一店序验收

2026-12-03，本地 React / Vite 原型；未发布。日常预览继续使用 http://127.0.0.1:5173/ 。临时 5174 生产验收服务已停止。

## 交付

- 六栋房屋来自用户桌面 `Frame 2147224363.png`。只裁切，不重绘、不重采样；原透明度、比例、人物和肉铺小狗均保留。六份 lossless WebP 解码后的 RGBA 与各原区域完全相同，全部 3,350,050 个非透明像素均被覆盖，桌面原图 SHA256 不变。详细裁切框与校验值见 [provenance](../../public/assets/hero-houses/provenance.json)。
- 原标题和副标题保留并移至房屋上方，默认白 T 小人在房屋下方起步。前五栋依次进入 ROARINGWILD、Rarely Alike、Medium Well、CDOU、SQUARE CIRCLE；咖啡店仅装饰，没有链接或键盘焦点。
- 五个房屋入口悬停／键盘聚焦放大至 104.5%，屋顶上方显示各自品牌名；退出恢复。滚动收拢为左侧文字导航，上滚还原；房屋与导航按同一品牌交接焦点，隐藏的一套入口不可 Tab。
- `src/data/storeOrder.json` 统一驱动房屋、首页章节、左侧导航、顶部 designer 菜单。稳定 ID 仍为 store-01、store-02、store-05、store-03、store-04，不更改商品、SKU 或状态键。访客种子按品牌固定。
- 右侧用户的小人、穿搭、购物逻辑保持原样；Hero 默认人物到右侧持久化人物的交接保留。减少动态模式不播放位移、放大或踏步，但保留品牌提示、入口和静态交接。

## 验证结果

`npm run check`：TypeScript 与 56 项测试通过（9 个文件）。`npm run build`：通过，应用块 674.86kB / gzip 86.32kB。保留既有超过 500kB 的非阻断体积提示。

浏览器通过 CUA 实际交互验证：

- 1280×720、795×852：六栋原比例完整显示，标题、品牌提示、人物无裁切，无横向溢出。
- 五个悬停提示和 104.5% 放大均通过；五个 Tab 焦点都显示对应品牌名，详见 [键盘结果](keyboard-results.json)。
- 点击五栋房屋能进入对应章节；减少动态模式逐一确认最终 section ID。正常模式再次确认 CDOU 精确落在 80px Header 下方（实测 79.82px）。咖啡店无入口。
- 正常模式向下交接、向上还原均通过；焦点在原房屋与对应左侧文字之间交接。转场中从 795px 调整至 1280px，再反向到顶部，房屋原始坐标完全恢复。
- 生产构建减少动态模式在 1280 / 795px 下通过。Hero 非 sticky、人物动画为 none；下滚进入文字导航及右栏，上滚恢复房屋和默认人物；最终状态 progress 1 / 0 正确。
- 四处新顺序交界的背景同时独立显示：棕→深蓝、深蓝→Medium Well 白底花纹、Medium Well 花纹→CDOU 白底斜纹、CDOU→暖米色。Pattern 未交换或跨品牌泄漏。
- 五个 Step inside the store 入口保持正确品牌链接。CDOU 首页与二级店铺各 10 件，A4 首位、A7 第十位；真实 SKU 和八条预览边界保留。
- 浏览器无 warning/error。未在本次 QA 增删购物袋、收藏或穿搭；不清空用户存储。原 Master Brief 与附件逐字节一致，未修改旧 sidewalk-demo。

机读记录：[浏览器结果](browser-results.json)。历史章节／商品验收：[上一轮](../chapter-surfaces-cdou/README.md)。

## 截图

- [1280px 首页](hero-1280.png)、[795px 首页](hero-795.png)
- [悬停品牌提示](hover-roaringwild.png)、[窄窗口品牌提示](hover-795.png)、[键盘聚焦](focus-roaringwild.png)
- [收拢中](gathering.png)、[795px 收拢中](gathering-795.png)、[进入街道](street-1280.png)、[795px 街道](street-795.png)
- [反向还原](reverse-1280.png)、[窗口调整后还原](resize-reverse-1280.png)
- [ROARINGWILD → Rarely Alike](boundary-roar-rarely.png)
- [Rarely Alike → Medium Well](boundary-rarely-medium.png)
- [Medium Well → CDOU](boundary-medium-cdou.png)
- [CDOU → SQUARE CIRCLE](boundary-cdou-square.png)
- [CDOU 首页](cdou-795.png)、[CDOU 店内十件](cdou-store-795.png)
- [减少动态 1280px](reduced-hero-1280.png)、[减少动态 795px](reduced-hero-795.png)、[减少动态街道](reduced-street-795.png)
- [最终用户预览](final-preview.png)
