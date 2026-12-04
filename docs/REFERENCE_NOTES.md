# Reference Notes — PHASE 01–07

## PHASE 07：整合边界

本阶段沿用前面已实际研究并验收的交互：Shopify 式章节 / 全屏背景、Rouje 式克制商卡、ROARINGWILD 式行内阅读，以及用户覆盖 Brief 的导航 / Hero 文案调整。没有更换参考方向、重新引入已删除的 Hero 标题、做出另外 11 个入口或添加手动换装。

本地实际整站与生产验收见 FINAL_ACCEPTANCE；正式像素人物参考依然没有提供，本阶段没有将占位美术写成参考已匹配。减少动态验证通过独立 QA 服务映射生产媒体条件完成，未操作系统设置或宣称跨浏览器认证。

## PHASE 06：像素角色参考边界

本轮接续授权明确：正式人物参考未到时可使用原创可替换像素占位。仓库未收到人物参考，不能将 Shopify 导航截图、商品摄影或几何 fixtures 当人物美术参考。当前 32×64 修长像素人物及前后行走帧由代码原创绘制，没有第三方角色素材；使用现有分部位 / SKU 映射，新图集按共同原点对齐。后续应按正式参考替换，不能宣称角色风格已获得最终确认。

其他站点的购买、行内详情与滚动研究沿用下方已验证记录；本阶段未改动已验收的交互范式。

## PHASE 05：ROARINGWILD 行内详情实际观察

2026-12-02 重新打开 [ROARINGWILD](https://roaringwild.com/)，点击 ROARINGWILD WOOL HALF-ZIP JACKET | GREY。URL 仍为首页；在首排商品下方出现横跨列表宽度的详情，后排商品自然下移。展开稳定后看到左侧大图、右侧商品名/价格/尺码/数量/Add to cart 和右上关闭入口。没有向真实购物车加购。截图：`verification/phase-05/roaringwild-inline-reference.jpg`。

Sidewalk 参考行内阅读关系，按 Brief 实现四列网格、所选行下方唯一面板、切换与关闭；保留自己的品牌内容、选项验证及紧凑商卡操作带。没有复制该站素材，也不宣称站点其他行为经过测试。下方 PHASE 01 的未确认记录为当时观察边界，本轮已经补充实际展开观察。

## PHASE 04：Rouje 商卡实际观察

2026-12-02 重新打开 https://www.rouje.com/en-us/collections/dresses?page=1，关闭地区/语言浮层后查看 ALEXINE 商品。默认有商品图、名称、价格、心形收藏和颜色数量；鼠标移到卡片后，图下方出现三个色样和 34/36/38/40/42 尺码。鼠标继续移入尺码行后，控件仍保留。截图保存在 `verification/phase-04/rouje-hover-reference.jpg`。

本轮实际验证了 Hover 与选项区域的保持；没有点击可能直接加购的尺码按钮，因此未修改真实购物车，也不宣称已验证该站真实购买反馈或缺货处理。Sidewalk 按最新视觉反馈使用图下两行窄操作带，明确选色后点击有效尺码直接 Quick Add；禁用缺货，并在同一操作带给出轻量成功反馈。商品大图不被覆盖，名称/价格/收藏位于下方。购买交互只参考 Rouje；没有沿用 SSENSE / Marimekko 的商卡购买机制。

## PHASE 03：视觉参考与用户截图

2026-12-01 实际打开 SSENSE 女装列表和 Marimekko 美国站并查看页面。SSENSE 使用克制的小号文字、干净商品背景和规律留白；Marimekko 以大幅花型/鲜明色块建立品牌环境，再以白色商品图形成清晰阅读层。这里只借鉴视觉与陈列，没有复制素材，也没有以它们的商卡交互替代 Rouje。

用户提供 Shopify Fulfillment 截图，最终导航按该图匹配：12px 等宽字、24px 行距、距左 16px，整组中心在视口 52%，持续固定。截图中的黄色框与箭头是位置标注，没有添加到 Sidewalk UI。由于 Sidewalk 当前只有六项，而参考图有十一项，保持每行节奏与整体中心位置，不人为撑高列表。

前三家的独立版式经浏览器检查后再实现后三家。横向章节的按钮/进度、画廊的 sticky 介绍、拼贴稳定位置以及手记式 lookbook 分别实测；具体记录在 `verification/phase-03/`。

## PHASE 02：重新研究 Shopify

2026-12-01 根据用户反馈重新打开两个 Shopify 参考，实际滚动并测量导航在视口中的位置：

- **Summer 2025 / Themes**：Themes 链接在滚动前后均为 x=22、y=172.5px；滚动后 scrollY=1719。截图确认紫色环境延伸至侧栏背后，内容在该环境中进行大幅位移/构图变化。
- **Fall 2026 / Shop**：Sections 导航在 scrollY=25437.5 和 25617 时均为 x=8、y=237px。导航自身的 computed position 是 static，固定效果由外围结构实现；这里参考的是最终视口行为，不照搬该节点的 CSS 属性。截图保存在 `verification/phase-02/shopify-fall-reference.jpg`。
- 结论：侧栏是固定的阅读参照；内容在旁边滚动。背景构成全视口环境，不能让中央内容有色而两边始终是另外两块底色。图片的位移、旋转和组合参与叙事，不能仅做逐段淡入。

Sidewalk 本轮采用 CSS sticky 场景承载 Hero、GSAP ScrollTrigger `scrub: true` 同步图片变换、真正 fixed 的侧栏内容和一层覆盖整个视口的共享背景。不使用 Shopify 的胶囊导航；仍遵循 Brief 的纯文字六品牌目录。

这两项反馈已作为基础布局与 Hero-to-Street 的衔接修正纳入 PHASE 02；六种店铺的独立商品构图和章节动画仍属于 PHASE 03，没有提前展开。

## PHASE 01 研究记录

检查日期：2026-12-01。使用浏览器实际打开 Brief 中四个 URL，滚动 Shopify 页面、检查商品列表，并尝试 ROARINGWILD 商品点击。这里只记录实际观察与未验证项；不把未确认交互写成已实现能力。

| 参考 | 实际观察 | 后续使用边界 |
|---|---|---|
| [Shopify Fall 2026](https://www.shopify.com/editions/fall2026#shop) | 页面可访问，提供连续长内容、Sections 导航和 Shop 等章节；进行了向下滚动，章节导航仍可访问。 | PHASE 02 再精查构图/变换进度，不推断该站与 Brief 拥有完全相同的 Hero 转场。 |
| [Shopify Summer 2025](https://www.shopify.com/editions/summer2025#themes) | 页面可访问，进入 Themes 锚点并向下滚动；观察到章节导航和多种内容组织。 | 借鉴章节组织，Sidewalk 的反向滚动、六入口收拢和不劫持滚动以 Brief 为准。 |
| [Rouje Dresses](https://www.rouje.com/en-us/collections/dresses?page=1) | 页面可访问，看到图片、名称、价格、颜色数量与多密度列表。国家/语言浮层和 Cookie 浮层影响交互，已尝试关闭。此轮未可靠验证 Hover → SKU → Quick Add 完整链路。 | PHASE 04 必须再次实测，不能宣称已完成商卡研究；商卡交互只以 Rouje 为参考。未向真实购物车加购。 |
| [ROARINGWILD](https://roaringwild.com/) | 页面可访问，规则商品列表；关闭订阅浮层后点击首件商品图片。观察窗口内页面 URL 保持首页，没有确认到带完整内容的行内详情。 | PHASE 05 再验证当前站点。无论参考站行为如何，Sidewalk 必须在商品所在行下方展开、全宽、单个详情，遵循 Brief。 |

用户像素小人参考图尚未提供。本阶段仅建立透明 PNG mapping fixtures 和默认服装路径，不将代码几何样本视为已验收的 Avatar 美术。

技术实现参照 [Vite 官方文档](https://vite.dev/guide/)、[React Router 声明式路由](https://reactrouter.com/start/declarative/installation) 和 [React useSyncExternalStore](https://react.dev/reference/react/useSyncExternalStore)。依赖版本经 npm 官方 registry 查询并由根目录 `package-lock.json` 锁定。
