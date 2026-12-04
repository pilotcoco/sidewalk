# Sidewalk · Final Local Acceptance

## 最新：取色提示、位置、CDOU 海报与水平步态

Hero 店名保留 22px Georgia 粗斜体，改为 sentence case；六种颜色直接取自对应房屋原图，颜色及取样坐标在 `src/data/heroHousePresentation.json`，不改图片。房屋与起始人物整体上移 28pt（37.333px）。左侧导航统一 600 字重、距页面左侧 12px，长名称自动适配同一字号。

首次试穿提示改为显示 4 秒后开始 0.3 秒渐隐，渐隐时不可交互，结束后移除；手动关闭及会话内仅提示一次保留。减少动态偏好下在 4 秒后直接隐藏。

CDOU 开场图替换为用户桌面 `20261204044613587.png`（1282×1616），原字节复制到 `/assets/campaigns/cdou.png`，不拉伸或裁切；海报与大标题错开，完整显示顶部文字。配置在 `storefrontPresentation.json`，重新导入仍保留；十件指定商品不变。

首屏步态使用同侧手臂／腿反向摆动，远侧相差半个周期。位置与全身朝向由同一个往返动画驱动；滚动交接时暂停本地巡走并平滑收敛位移，避免朝向与实际移动不一致。下滑保持起始高度水平走到右边，人行道起点与该高度对齐，再接回原右栏路径。上滚反向恢复，页脚脚线限制保留。

实测 1101px 下跨越期间 y 始终为 644.242px；795px 交接时 Hero 与右栏用户 y 同为 591.945px。59 项测试、TypeScript 和构建通过，正常／减少动态、1019／795px 导航及 1101px 海报与步态已验证。见 `verification/hero-colors-spacing-tip/README.md`。


## 后续批注：侧身行走、试穿引导与点赞计数

首页副标题最终为 “INDEPENDENT LABELS. SHANGHAI PERSPECTIVE.”。所有房屋提示统一 22px Georgia 粗斜体，咖啡店显示 SQUARE CIRCLE，但仍不新增店铺或导航入口。首屏默认角色使用代码原生侧身像素人物，慢速左右行走时转向、摆臂及迈步；侧身样式不替换右栏持久化穿搭。

右栏 “SIDEWALK TRY ON” 单行、600 字重，借用现有章节留白适配字号，不改三栏宽度。首次滚动抵达右栏时显示 “Tap a heart to save a piece and try it on.”，可关闭，10 秒后自动消失，同一浏览会话不重复显示。Hero 提前交接期间将用户固定在右侧人行道；街道实际抵达后接回原 sticky 路径，避免提早跳到屏外。

顶部爱心与收藏抽屉共用原有收藏及试穿记录的去重视图，保留旧记录，重复点赞／试穿不累加。显式从收藏移除时仅清除该条点赞／收藏，不更改衣服、购物袋或其他商品的心形。新增去重和移除回归测试，TypeScript、59 项测试、构建通过；正常／减少动态、手动关闭与自动关闭均通过浏览器验证。


## 最新批注：房屋、店铺内容与页脚人物

完成用户的 17 条浏览器批注。房屋提示采用大标题同款 Georgia 粗体，字号由 9–12px 调整为 27–36px；咖啡店仍无链接或虚构品牌，增加悬停放大和同向向左收拢。首屏人物为 43.008×86.016px，在房屋下方以 12 秒周期慢速左右行走，下滚时在 Hero 进度 50% 交接右栏持久化人物；反向恢复，减少动态模式静态交接。

Medium Well 花纹单独设为 50% 不透明度，不影响白底、主视觉、商品及文字。Medium Well／CDOU 结尾只保留居中 “Step inside the store”。删除指定的 CDOU 介绍、可见标题及小配图（保留屏幕阅读器章节名），不改十件商品。所有商品卡移除末行预览／演示价格文案，原规格及购买限制保留；加号与标题保持同色。SQUARE CIRCLE 章首标识使用文字。

页脚八人缩至 38.4×76.8px，左对齐占内容区 60%；用户保留右栏和向左看的动作，脚线在页脚人群处停止，不再继续下移。验证包含反向滚动和减少动态模式；TypeScript、58 项测试及构建通过。记录见 `verification/hero-store-footer-refinements/README.md`。


## 最新：房屋 Hero 与统一店序

首页使用桌面原图 `Frame 2147224363.png` 的六栋插画房屋替代旧照片拼贴；保留原标题，并置于房屋上方。前五栋依次绑定 ROARINGWILD、Rarely Alike、Medium Well、CDOU、SQUARE CIRCLE，第六栋咖啡店仅为装饰。悬停／键盘聚焦轻微放大并在屋顶上方显示品牌名，点击进入对应首页章节。正向滚动收拢为左侧文字导航，反向还原；减少动态模式保留静态房屋和可用交接。

`src/data/storeOrder.json` 是首页章节、房屋、左侧导航、顶部 designer 菜单的唯一店序来源。ID、slug、商品归属和每家背景配置不变，模拟访客以品牌 slug 固定种子，不因换序而换组。CDOU 仍为指定的 10 条记录。Hero 小人从房屋下方进入右栏，原有持久化穿搭和购物逻辑保持原样。

TypeScript、56 项测试、生产构建通过；1280 / 795px、四处新章节交界、正反向滚动、转场中调整窗口和减少动态模式已验证。详见 `verification/house-hero/README.md`。


最新验收（2026-12-03）：店铺背景各自覆盖所属章节全宽，交界同时保留两种背景，Hero／页脚不串色或 Pattern；独立店页一致、分类页维持中性。CDOU 切换指定 10 条采集（A4 首位、A7 第十位），两件共 24 组真实规格、其余 8 条保留演示标记，76 图复制一致。五店 CTA 改为 Step inside the store；导航统一无衬线大写单行，640／795px 不裁字、不覆盖商品。55 项测试、类型检查和生产构建通过，四处边界、五店路由、CDOU 详情／分类／加购／换装及减少动态分支均实测。CDOU 暂缺专属 Pattern，使用已注明的独立原创牛仔斜纹占位，不借用 Medium Well 图案。Hero、Master Brief 及 Rarely Alike 最新原图均核对一致；保留旧保存状态兼容，不清除用户数据。见 [本轮记录](../verification/chapter-surfaces-cdou/README.md) 和 [双章节边界](../verification/chapter-surfaces-cdou/boundary-02-03.png)。下方为历史记录。

最新验收（2026-12-03）：四家用户主视觉原图替换、五店双倍 Logo 与同行右对齐风格描述、指定深色背景及 Medium Well 白底透明花纹平铺、三家居中实心入口均完成。页脚有 8 个独立彩色穿搭小人；用户留在右栏，到页脚持续向左看。52 项测试、类型检查与构建通过，1280 / 795px、反向滚动和减少动态分支通过，无浏览器 warning/error。原图与 Master Brief 的字节一致性已核对。见 [本次验收](../verification/campaigns-and-footer-crowd/README.md) 和 [页脚截图](../verification/campaigns-and-footer-crowd/footer.png)。下方为历史记录。

当前验收：五家采集品牌、150 条记录（91 条真实商品、59 条明确标记的补拟预览），首页各 12 件、店内各 30 条；第六个位置已移除。分类菜单直达跨品牌页面，保留小人；多个爱心独立持久化，扩散反馈恢复，加号统一细线。Hero 小人缩至 80% 并轻踏步，页脚仅保留第一段且小人可走入留白踱步。51 项测试与生产构建通过；1280/695px 浏览器功能、771px 长名称无重叠、减少动态分支均已验证。见 [当前完整记录](../verification/real-brands-and-walk/README.md)、[分类与爱心](../verification/real-brands-and-walk/category-hearts.jpg)、[页脚行走](../verification/real-brands-and-walk/footer.jpg)。下方数据、品牌数量及截图为历史基线。

最新修订：Hero 文案下新增默认白 T / 短裤小人，随滚动移入右侧人行道并接续原角色，上滚可还原；穿搭与购物状态保留。695、1280、1440px 及减少动态分支均已验证，41 项测试与构建通过，见 [小人转场记录](../verification/hero-avatar-entry/results.json) 和 [首屏效果](../verification/hero-avatar-entry/hero-current.jpg)。

最新修订：首页三栏改为 7% / 86% / 7%，左右宽度各缩为原来的 70%，中间自动扩展。640、901、1440、1920px 实测导航和人物均不越栏、不重叠，无横向溢出；41 项测试与构建通过，见 [栏宽验收](../verification/slim-street-rails/results.json) 和 [效果截图](../verification/slim-street-rails/street-7-86-7.jpg)。

最新修订：页脚新增 Sidewalk 品牌理念，聚焦亚洲独立新锐设计师、为小型品牌开拓美国受众，以及更多元的风格选择。901px 全文排版无横向溢出，TypeScript 与构建通过，见 [品牌理念页脚](../verification/brand-footer/sidewalk-mission.jpg)。

最新修订：六家 Step inside 均移入地址信息区最右侧并改为品牌配色实心按钮，保留 16px / 600 字重。901px 实测全部右对齐且不与文字重叠、每家只有一个入口；41 项测试与构建通过。见 [地址区按钮截图](../verification/filled-store-entry/address-right-filled.jpg)。

最新修订：Hover 改为左侧颜色、右侧尺码的单行布局，高度 44.8px（原 80%）；Between Reeds 首页节左右留白从 5% 减至 2.5%。901px 首页/店内及 640/1440px 首页均实测无选项重叠，TypeScript 和构建通过，见 [当前单行 SKU 验收](../verification/single-line-sku/results.json)。

最新修订：SKU 颜色和尺码可任意顺序选择，只有 7 个明确售罄演示 SKU 保持禁用。首页与详情均实测尺码先选、颜色补选和售罄组合，加购依然要求完整有效选项；41 项测试和构建通过。见 [当前 SKU 选择验收](../verification/sku-selection-flexible/results.json)。

最新修订：You 头顶加入无文字 reload 按钮，恢复白 T、短裤及基础鞋并结束试穿反馈，购物袋不变，刷新保留。40 项测试和构建通过，实际点击及刷新结果见 [默认穿搭重置验收](../verification/avatar-reset/results.json)。心形缩至 80% 并居中、SIDEWALK TRY ON 标题及 Step inside 16px/600 字重已验证，见 [尺寸与文字修订](../verification/type-heart-refinement/results.json)。

最新批注：六家首页与店内全部四列三排、每店 12 件，横向间距 16px、纵向 24px。右上试穿心形为 1.5px 等粗描边、72% 不透明度白色圆底，默认空心、试穿后红色实心。1080 / 1440px、第三排详情及新 SKU 试穿/加购通过；39 项测试和构建通过。见 [当前四列布局验收](../verification/four-column-grid/results.json)。以下为此前历史。

最新批注：Hero 标题缩至 90%，上方全大写短文案；首页六家商品全部两列方图、原图色彩、无白框。粉色心形独立试穿并在小人身上放大淡出，图下 + 在有效选项后加购。每家结尾唯一 Step inside。39 项测试和构建通过，见 [当前浏览器验收记录](../verification/street-try-on/results.json)。下方其余说明为此前验收历史。

最新批注修订：所有商品卡 Quick Add 现为图片底部 56px 覆盖浮层，右侧删除 Simulated visitors 及店名文字、保留在线人数。首页 36 张与六店 48 张验证通过，记录见 [image-hover](../verification/image-hover/results.json)。以下原阶段截图和尺寸为历史验收记录。

2026-12-02。PHASE 01–07 的本地实现均已完成，PHASE 04–06 已逐阶段验收，PHASE 07 的整站浏览器与生产构建检查通过。正式用户仍可继续审阅原型；没有发布、合并或权限变更。

日常预览：[http://127.0.0.1:5173/](http://127.0.0.1:5173/)，已保留在 Hero。原始 Master Brief 保持字节一致。完整阶段历史见 [IMPLEMENTATION_PLAN](IMPLEMENTATION_PLAN.md)，机器可读结果见 [PHASE 07 results](../verification/phase-07/results.json)。

## 最新小人区修订

按新截图将访客缩至 80%，集中在右栏上方偏左，各店独立吸顶；用户缩至 70%，沿右侧可用高度随浏览进度往下走，上滚反向、停下 idle。38 项测试和构建通过，比例、位置、换店与底部边界均有实际浏览器记录，见 [紧凑小人区验收](../verification/avatar-compact/README.md)。

## Hero 与访客分离批注修订

已恢复加粗 Hero 口号及上海副标题，两个浏览入口改为 Walk by category / Walk by designer。自己的角色继续跟随整页，门店访客现在是六个分别与店铺等高的独立 sticky 组，离店时随所属店铺离开；不再使用一个全局固定访客组来换内容。557px 文案、两个门店边界和店内详情开/关高度已实际验证。当前为 38 项测试通过；截图与记录见 [最新修订](../verification/hero-slogan/README.md)。下方 PHASE 07 指标是该阶段结束时的历史基线。

## 验收结果

| 项目 | 实际验证结果 |
|---|---|
| Hero | 17 张图片全部加载；6 张具有品牌映射，11 张仅为氛围。540px 时发生缩放/旋转，向上回到 0 与初始矩阵完全一致。CTA 后首店顶端 80px、图片退场、六个可用目录入口。中央文案已按后续批注恢复口号与上海副标题。 |
| Header / 目录 | 服务条始终黑底白字；主导航 50px、字标 28px；三个功能图标及品类/设计师菜单可用。桌面目录 x=16px、12px 等宽字、24px 行距、中心 52%，滚动中固定。 |
| 六店 | 六种首页构图各 6 件，六家独立页各 8 件；品牌、设计师、示意工作室与虚构地址均有。逐家通过实际入口访问及截图。 |
| 布局 | 1280 / 1440 / 1920px 首页 1:8:1、店内 9:1，无页面横向溢出，右栏不覆盖商品。 |
| 窄窗口 | 640–1100px 保留购买/导航，侧栏在原轨道 sticky，店内两列。687px 六店无横向溢出；480px 使用可横向浏览的 640px 画布。短窗口减少显示的模拟访客，保留自己的角色。 |
| 商品卡 | 图下 56px、颜色与 11px 尺码两行，图片重叠 0；未选颜色/缺货禁用。键盘两次加购保持 scrollY=2149、卡片 405.60px，不跳页、不强开抽屉。 |
| 行内详情 | 图片/名称打开唯一面板，绑定商品所在行，切换与关闭正常。两列/四列断点重排时仍位置正确，颜色 Silver / 尺码 36 保留。图集、护理、尺码表与购买可用。 |
| 路由 / 返回 | 首页、品类、收藏均能进入并展开目标；直接/旧锚点与刷新正常。旧 Skip hash 的回位问题已修复，前后 y=2133；Escape 关闭详情后焦点回原商品。未知店铺有可用返回入口。 |
| Bag / Wishlist | 收藏同步，Choose options 正确展开；$95×2+$180=$370，增量后 $465，非法 0 回退并提示，恢复数量得 $370。刷新保留 Bag(3) / Wishlist(1)。 |
| Avatar | 下滚 walking/down，上滚 walking/up，停止 idle；加购后自动换装，跨店/刷新保留。裙装互斥、移除回退与全部部位沿用 PHASE 06 已验收逻辑。无鼠标跟随、手动换装或 My Look。 |
| 模拟访客 | 六店各自人数/三位不同访客，明确 Simulated visitors；随当前店变化，不截获商品鼠标事件。短窗口仅显示代表性少量访客。 |
| 键盘 | Skip 聚焦 main 且不添加 hash；抽屉 Tab/Shift-Tab 循环及 Escape 还焦；可用颜色/尺码直接加购；横向陈列 20%/02 → 40%/03，可继续离开章节。 |
| 减少动态 | 本机 QA 服务对真实生产响应映射媒体条件，验证同一 reduced 分支：静态 Hero、无人物/访客动画、原生横向 overflow；scrollLeft 363→726，页面 y=6765.5 不变；静态情况下购买与换装可用。修复精确 CTA 终点时目录仍隐藏的问题。未更改或认证 OS 偏好切换。 |
| 慢图 / 缺图 | 首件商品图延迟 6 秒，加载前后图片 273.60×342px、卡片 431px、操作带 56px；404 后统一中性占位，几何相同，详情仍可开。预期 404 与程序异常分别记录。 |
| 素材替换 | 实际复制一张已有合法本地图，仅改商品 JSON 的 src/alt/尺寸，页面主图与说明同步；随后原文件按字节恢复、临时图移除。327 个 manifest 路径均存在。 |
| 数据保护 | 主要商业交互测试在独立 5174 QA origin，初始为空。只通过 UI 移除本次新增的 SKU / 收藏，最终恢复为空；未清空存储或覆盖 5173 的购买数据。 |
| 最终运行 | 正常生产与开发页面新鲜刷新后的 warning/error 均为空。5174 临时页/服务已关闭，5173 保持运行；商品数据与 Master Brief 保持原样。 |

## 自动检查与包体

`npm run check` 通过 TypeScript 与 37 项测试（7 文件）；`npm run build` 通过，80 个模块。新增测试覆盖窄窗口两列时的每件商品行插入顺序，其余数据、SKU、购买、持久化、穿搭、Hero 几何、六店与图集测试均通过。

| 生产文件 | 原始体积 | gzip |
|---|---:|---:|
| app | 159.23kB | 23.91kB |
| React / Router | 256.22kB | 81.34kB |
| GSAP / ScrollTrigger | 113.31kB | 44.51kB |
| runtime | 0.59kB | 0.35kB |
| CSS | 36.50kB | 8.75kB |

按依赖分包后，无 >500kB 的 Vite 警告，便于独立缓存；没有宣称未测量的总传输量、Lighthouse 分数或帧率提升。图片本地化、预留尺寸与 lazy loading 保留；滚动仍使用局部 rAF / transform / opacity。

## 本阶段主要文件

| 文件 | 作用 |
|---|---|
| [AssetImage.tsx](../src/components/media/AssetImage.tsx) / [image-unavailable.svg](../public/assets/shared/image-unavailable.svg) | 共用图片失败回退，保留尺寸与替换数据入口。 |
| [compact.css](../src/styles/compact.css) / [platform.css](../src/styles/platform.css) / [global.css](../src/styles/global.css) | 窄窗口 / 短窗口降级，平台样式与导入顺序整理。 |
| [StoreProductGrid.tsx](../src/features/store-detail/StoreProductGrid.tsx) / [StorePage.tsx](../src/pages/StorePage.tsx) / [useCompactLayout.ts](../src/utils/useCompactLayout.ts) | 列数与行内面板一致；平级稳定 key 保留重排中的选择。 |
| [App.tsx](../src/App.tsx) / [HomePage.tsx](../src/pages/HomePage.tsx) / [NotFoundPage.tsx](../src/pages/NotFoundPage.tsx) | 可聚焦 main、Skip 历史处理、恢复位置与未知路由。 |
| [useHeroSequence.ts](../src/features/hero/useHeroSequence.ts) | 窄窗口 sticky 目录的终点几何、减少动态精确 CTA 边界。 |
| [DesignerNavigation.tsx](../src/components/navigation/DesignerNavigation.tsx) / [layout.css](../src/styles/layout.css) | 移除不再使用的隐藏文案节点和样式。 |
| [Hero.tsx](../src/features/hero/Hero.tsx)、[ProductCard.tsx](../src/components/product/ProductCard.tsx)、[ProductDetail.tsx](../src/features/store-detail/ProductDetail.tsx)、[shared.tsx](../src/features/storefronts/shared.tsx)、[ShoppingDrawer.tsx](../src/features/commerce/ShoppingDrawer.tsx) | 接入共用图片回退，保留原购买/构图逻辑。 |
| [vite.config.ts](../vite.config.ts) / [qa-preview.mjs](../scripts/qa-preview.mjs) / [storeDetail.test.tsx](../tests/storeDetail.test.tsx) | 生产分包、本机异常场景预览与行位置回归。 |

## 代表截图

- [最终 Hero](../verification/phase-07/final-desktop.jpg) / [街道与紧凑操作带](../verification/phase-07/final-street.jpg)
- [收拢中间态](../verification/phase-07/hero-gathering.jpg)
- [687px 店内详情](../verification/phase-07/narrow-store-detail.jpg) / [687px 品牌页](../verification/phase-07/narrow-petal-frequency.jpg)
- [跨品牌购物袋](../verification/phase-07/bag-cross-brand.jpg)
- [慢图等待](../verification/phase-07/slow-image-pending.jpg) / [缺图回退](../verification/phase-07/missing-image-fallback.jpg)
- [减少动态横向浏览](../verification/phase-07/reduced-motion-carousel.jpg) / [真实替换流程检查](../verification/phase-07/asset-replacement-check.jpg)

每家店的首页和独立页截图均在 [verification/phase-07](../verification/phase-07/README.md)。早期失败 / 修复后结果保留在 JSON，没有将失败当成通过。

## 已知边界与替换入口

当前品牌、设计师、地址、商品照片/规格均为示意；部分第二张图仍为 SVG。人物是未收到正式参考图时按授权制作的原创可替换像素美术。访客/在线人数全部模拟。没有真实登录、支付、订单、库存、后端、实时通信或移动端专属布局。OS 偏好实际切换、所有浏览器/设备的正式兼容认证未完成。

替换入口：商品 `src/data/products/products.json`，品牌/工作室 `src/data/stores/stores.json`，Hero `src/data/hero.json`，角色 `src/data/avatar.ts` 与 variants.avatarSprite，访客 `src/data/mockVisitors.ts`。图片在 `public/assets/`；角色图集为 32×64 单格、5×2 帧、160×128 PNG。完整操作见 [ASSET_GUIDE](ASSET_GUIDE.md)。

根目录没有 Git 仓库，未初始化；旧 `sidewalk-demo/` 及其 Git 历史保持不变。没有发布本站；将来静态托管需为 `/stores/:slug` 配置回退到根 index.html。
