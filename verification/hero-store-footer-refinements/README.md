# 房屋、店铺与人物批注验收

2026-12-03，本轮完成 17 条原批注 + 5 条追加批注 + 1 条上海副标题批注。当前正常预览仍为 http://127.0.0.1:5173/ ，已重新打开并保留首页；未发布。临时 5174 验收服务已停止。

## 最终呈现

1. 房屋提示采用与大标题相同的 Georgia，最终为 **22px、斜体、700 字重**，覆盖先前三倍字号要求。前五个房屋入口不变；最右侧咖啡店悬停也显示 SQUARE CIRCLE，支持相同放大与向左收拢，不新增第六个品牌或链接。
2. 首页默认人物放大为 43.008×86.016px，在房屋正下方侧身左右行走，12 秒往返；有迈步、摆臂及转向。侧身像素图形由 SVG 代码实现，不改原素材或右栏服装。下滚到 Hero 进度 50% 时完成人行道交接；过渡期间固定右栏位置，避免因街道尚未到达而跳到屏外。反向恢复；减少动态时保持静态。
3. 副标题最终为 **INDEPENDENT LABELS. SHANGHAI PERSPECTIVE.**。
4. Medium Well 白底 Pattern 为单独图层、50% 不透明度；文字、商品、海报不受影响。Medium Well／CDOU 结尾只保留居中 “Step inside the store”。
5. 删除指定 CDOU eyebrow、可见品牌标题、DesignerNote、小配图及图注。保留仅供屏幕阅读器读取的章节名、原大主图与标题性短句，以及指定的 10 件商品。
6. 商品卡末行 “Editorial preview · demo price” 删除。加号采用标题同色，即使不可购买也不淡化；原 SKU／购买限制和详情来源说明保留。SQUARE CIRCLE 章首采用文字标识，不再使用 Logo 图片。
7. 页脚八人尺寸为 38.4×76.8px（此前 80%），靠左占内容区 60%，保留各自动效。右侧用户仍在原栏并向左看，脚线在页脚人群处停止，不继续下移；上滚恢复普通行走路径。
8. “SIDEWALK TRY ON” 单行、600 字重；借用现有章节边距，未改三栏宽度。首次抵达右栏时显示 “Tap a heart to save a piece and try it on.”，有关闭按钮，10 秒自动消失，会话内不反复弹出。
9. 顶部爱心数、红色商卡心形、收藏列表共用旧收藏与试穿记录的去重视图。重复试穿仍触发换装／红心反馈，但不增加数量；显式移除收藏不会脱下用户衣服，也不影响购物袋。旧数据保留，没有清空存储或批量迁移。

## 验证

- `npm run check`：TypeScript 与 **59 项测试**通过，10 个测试文件。
- `npm run build`：通过。应用块约 678kB / gzip 87kB，保留已有超过 500kB 的非阻断提示。
- 1019×852、795×852：房屋、提示、人物与单行标题无横向溢出；咖啡店提示在视口内。
- 首屏人物实测 43.008×86.016px，往返位移发生；全部六栋房屋一起向左收拢，咖啡店从右侧进入左侧后淡出。
- Hero 进度 0.6048、795px 下，右侧用户 top≈365px，Tooltip 在 (503,364) 处可见；抵达街道后接回原 sticky 路径。手动关闭后立即为 0 个提示框；另一新会话未关闭的提示在超过 10 秒后消失。
- 收藏在隔离 5174 来源实测：原有 2 件，点赞两件后为 4，重复点同一件仍为 4，抽屉也是 4 件。随后移除仅本次新增的两条并恢复此前默认服装，回到原有 2 件。未改日常 5173 的购物／穿搭数据。
- Medium Well Pattern opacity=0.5；加号与标题同为 rgb(64,69,61)，CDOU 同为 rgb(69,74,62)，disabled opacity=1；原不可买状态不变。两家 studio-visit 均已移除，唯一店铺入口正确居中。
- SQUARE CIRCLE 章首图片数量为 0；CDOU 首页仍为 10 件。全部商品卡 provenance 行为 0。
- 页脚人物实测 38.398×76.797px、内容宽度比例约 0.60；1019px 下用户脚线 737.63px、人群脚线 737.84px，用户不再下移。上滚再返回正确恢复。
- 减少动态模式：侧身转向、迈步、左右巡走均为 animation none，街道交接保持可用。浏览器无 warning/error。
- `MASTER_BRIEF.md` 与原附件逐字节一致；原插画、品牌采集图片及旧 sidewalk-demo 未作修改。

机读记录：[原批注结果](browser-results.json)、[最终追加结果](followup-results.json)。最终样式以本页及追加结果为准；较早截图保留过程版本。

## 截图

- [最终首页](final-preview.png)、[1019px 咖啡店提示及侧身人物](final-hero.png)、[795px 最终提示](final-hero-795.png)
- [首次到达人行道的提示框](try-on-tip.png)、[爱心计数与四件收藏](likes-count.png)
- [Medium Well 透明花纹](medium-pattern.png)、[Medium Well 居中入口](medium-ending.png)
- [CDOU 精简开场](cdou-opening.png)、[CDOU 居中入口](cdou-ending.png)、[SQUARE CIRCLE 文字标识](square-text-logo.png)
- [1019px 页脚](footer-1019.png)、[795px 页脚](footer-795.png)
- [减少动态页脚](reduced-footer.png)
