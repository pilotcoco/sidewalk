# Sidewalk Implementation Plan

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


## 当前状态

**PHASE 01–07 均已完成。PHASE 06 已验收；PHASE 07 实施与本地整站验收已完成。** 保留已验收的视觉与交互方向，补齐窄窗口安全降级、图片失败回退、键盘锚点返回及减少动态的首店边界。最终记录见 [FINAL_ACCEPTANCE](FINAL_ACCEPTANCE.md)。仅本地交付，没有发布、合并或权限变更。

| 阶段 | 状态 |
|---|---|
| 01 Foundation & Data Architecture | 完成 |
| 02 Hero & Navigation Transition | 完成 |
| 03 Six Storefronts & Scroll Choreography | 完成 |
| 04 Product Cards & Commerce Interactions | 已验收 |
| 05 Individual Store Pages | 已验收 |
| 06 Pixel Avatar & Mock Live Presence | 已验收；人物为原创可替换像素占位 |
| 07 Visual Polish, Integration & QA | 完成；本地整站验收通过 |

## 最新用户修订：章节独立背景与 CDOU 指定素材

- 移除首页按 active store 全屏换背景的行为。五店分别用自身伪元素覆盖所属章节及两侧栏后方，四处边界同屏时两种背景同时保留；Medium Well 平铺不进入前后店或页脚。独立店页保留自身背景／Pattern，分类与 Header 使用中性可读底色。
- CDOU 使用 #FFFFFF；没有找到明确归属的专属 Pattern，因此采用独立、可替换的临时原创浅牛仔斜纹，未使用 Medium Well 的图。替换步骤与来源记录见 ASSET_GUIDE。
- 导入独立 `data/cdou-capture` 中的 10 条、A4 首位 / A7 末位，原样复制 76 张 1:1 图；保留两件各 12 组真实规格和另外 8 条演示标记。当前总目录 130 条 / 582 组采集规格，其他四品牌及整站 Hero 拼贴不变。
- 保留旧 CDOU 查询仅供保存状态兼容，不重新加入分类、网格或可购集合。纠正一条旧裤子被归为上衣的保存状态时，局部迁移部位并保留无关服装，不清空／重写用户原存储。
- 五店 CTA 改为 Step inside the store，原路由和布局保留。左栏统一 Arial 无衬线、全大写、相同字号、单行，利用最小共同章节留白适配长名称；三栏仍为 7:86:7。固定文字按其实际背后章节对比度显示，选中态保留。
- 55 项测试、TypeScript 与构建通过；1280 / 795 / 640px、四处边界、五店 CTA、CDOU 主图和 A4/A7 详情／选项、分类、隔离生产预览加购／换装、减少动态均通过，无浏览器 warning/error。Rarely Alike 2458×1652 新图复验一致。见 `verification/chapter-surfaces-cdou/`。以下为历史修订。

## 用户批注修订：品牌主视觉与页脚人群

- 四张桌面原图和透明花纹复制至 `public/assets/campaigns/`，逐字节校验一致。ROARINGWILD、Rarely Alike、SQUARE CIRCLE、Medium Well 的指定开场改为图片，SQUARE CIRCLE 保持原比例居中，移除原开场的滚动缩放。Rarely Alike 删除装饰花和大段结语。
- 五店 Logo 尺寸翻倍至最大 180×48px，风格描述移至同行最右侧，删除 Independent label。指定三家店尾只保留居中实心 Step inside。
- 两家背景分别为 #6A5750 / #002132，深色背景使用白色文字与 Logo；Medium Well 白底、透明花纹按原比例平铺。`storefrontPresentation.json` 与导入脚本配合，重新导入仍保留用户展示选择。
- 页脚文字下增加 8 个不同彩色穿搭的人物，服装与用户状态隔离。用户取消走入页脚与踱步，留在右侧原车道，到页脚时使用代码绘制的像素侧脸向左看并保持，离开时恢复。
- TypeScript、52 项测试和生产构建通过；1280×720 / 795×852 实测图片、比例、标题行、居中按钮、八人活动、用户朝向与减少动态分支，无浏览器 warning/error。详见 `verification/campaigns-and-footer-crowd/`。以下为历史记录。

## 用户批注修订：真实品牌、分类页与行走反馈

- 用户确认改为采集库中的五家品牌，移除第六个位置。依次为 ROARINGWILD、Rarely Alike、CDOU、SQUARE CIRCLE、Medium Well，保留五种现有章节构图；首页各 12 件、店内各 30 条，Hero 17 图均来自采集图片，五张有导航映射。
- `scripts/import-brand-capture.py` 从 `data/brand-capture` 导入 150 条记录与 570 组采集规格，保留原始名称、价格、币种、商品图及来源。原库不改；旧目录归档于 `data/demo-catalog-before-capture.json`。59 条补拟记录保留演示标记与不可购买的内部试穿占位，不虚构商品 SKU 或库存；缺失材料、尺码和门店地址不补造。
- 商品新增原始来源、变体价格、CNY 和不可购买预览状态。购物袋按所选变体价格记账，USD/CNY 分别小计；不将 Bikini Set 的 $139 误算为集合最低价 $27。没有品牌专用像素素材时复用已声明的通用示意图层，未支持的配饰不错误换到衣服部位。
- Walk by category 不再展开到品牌，直接进入 `/categories/:category`。分类页为 9:1、跨五品牌、四列网格，保留右侧用户小人、商品品牌标识、Hover 与行内详情；Tops 71 件，Bottoms 52 件。分类页不展示某一家店的模拟访客。
- 商品爱心与当前穿搭解耦，独立 Try-on History 持久化；试穿其他商品、重置衣服和刷新均保留所有已点击商品的实心红心。重复点击继续换装和触发 1.2s 扩散红心。商卡与购物袋加号改为 1.25px 细线 SVG。
- 首屏小人缩为此前 80%（35.84×71.68px），idle 时原地踏步并轻微起伏；滚动交接时放大到右栏原尺寸。页脚仅保留字标和第一段，预留 220px 空白步行区；用户小人滚动走入文本中央下方、左右踱步，上滚退出，文字不被覆盖。减少动态模式使用静态位置及反馈。
- 真实长图集改为可滚动缩略图，修复 SQUARE CIRCLE 17 图导致的详情宽度溢出；窄窗口商品名与价格分行，771px 全部 Tops 卡片均无重叠。
- 51 项测试（9 文件）、TypeScript 和构建通过。实际验证五家首页/店内、分类、图片、图集、爱心及刷新、不同币种加购、换装、页脚正反向和减少动态模式；普通与减少动态预览无 console warning/error。临时 5174 加购已逐项移除并恢复默认衣服，日常 5173 的购物状态未用于测试。临时标签与服务关闭，日常页面展示 Tops 分类。
- 主要文件：三份目录 JSON、导入脚本、catalog 类型、CategoryPage/Header、ProductCard/ProductDetail、Cart/tryOn 状态、AvatarArea/useScrollWalk、Hero 转场及对应样式。完整截图与数据见 `verification/real-brands-and-walk/`。下方均为历史修订记录。

## 用户批注修订：Hero 小人走入人行道

- 在 Hero 文案区下方 18px 放置默认白 T、短裤及基础鞋子的像素角色，尺寸与右栏用户角色一致（44.8×89.6px）。复用原分层素材及滚动行走帧，不新增图片素材。
- 加入现有 ScrollTrigger 转场：根据真实文案边界与右栏角色位置计算起终点，小人随滚动向右移动，在转场末尾与右栏角色交接；上滚可反向还原。交接前隐藏右栏自己的角色及 reset 操作，避免双人重影或隐藏控件获焦。
- Hero 始终展示默认穿搭，进入右栏后继续使用持久化穿搭，不重置试穿、购物袋或收藏。减少动态效果时保留静态首屏小人，进入街道后直接显示右栏角色；滚动回页顶时朝向恢复正面。
- 实际验证 695×852、1280×720、1440×900 的起点、途中和到达状态，1280px 反向还原、1280×540 短窗口及 resize 后重算，均无横向溢出。独立生产预览验证减少动态分支，console warning/error 为空。
- 41 项测试、TypeScript 与生产构建通过。主要文件为 Hero.tsx、useHeroSequence.ts、hero.css、useScrollWalk.ts；截图与数据见 `verification/hero-avatar-entry/`。日常预览已刷新回 Hero，临时预览及验收标签已关闭。

## 用户批注修订：收窄左右栏

- 首页三栏从 10% / 80% / 10% 调整为 7% / 86% / 7%，左右各为原宽度的 70%，中间随窗口自适应加宽。固定品牌导航同步改为 7%，长品牌名可换行。
- 较窄窗口中，用户角色放在访客组下方并居中，避免人物重叠或越出右栏；保留原有人物尺寸及滚动行走。店内两栏保持 9:1。
- 实际验证 640、901、1440、1920px 窗口，导航文字与人物均在各自栏内，无人物重叠及页面横向溢出；1440px 下左右各约 100.8px，中间约 1238.4px。
- 41 项测试、TypeScript 与生产构建通过。主要文件为 layout.css、compact.css 和 heroGeometry.test.ts；截图及数据见 `verification/slim-street-rails/`。下方原比例为历史记录。

## 用户批注修订：Sidewalk 品牌理念页脚

- 首页页脚扩展为品牌理念：标题 Independent design deserves a wider audience.，介绍从上海出发汇集亚洲独立新锐设计师，帮助小型品牌接触美国新受众、讲述自己的故事并按自己的节奏成长，为消费者提供更多审美视角、风格与选择。
- 保留 Sidewalk 字标、Go where your taste takes you. 及较小的原型说明；两段正文采用 16px / 1.75 行高并限制阅读行宽，沿用当前章节背景，不增加额外促销或功能入口。
- 文案集中于 src/data/brand.ts，由 HomePage.tsx 渲染；layout.css 调整层级与段落留白。901×852 浏览器实测页脚高约 641.39px，全文正常换行、无文本横向溢出，截图及测量见 `verification/brand-footer/`。
- TypeScript 与生产构建通过。本次为品牌文案和排版修改，没有更改商品、购物/穿搭状态或 Master Brief。

## 用户批注修订：地址区右侧实心进店按钮

- 将每家首页章节唯一的 Step inside 从地址区下方独立居中位置移入 StudioVisit 的地址信息区。左侧保留原地址文字，按钮位于同一区域最右侧并垂直居中。
- 使用品牌前景色实心底、品牌背景色文字，保留 16px / 600 字重与原店铺路由/街道书签逻辑。六个独立章节不再额外渲染第二个 StoreEntry。
- 901px 实际测量六家均只存在一个入口，均位于 studio-address 内，与地址区右边缘误差 0px，文本不与按钮重叠；六个按钮均为非透明实心底、16px / 600。
- 现有唯一入口/路由检查及其余共 41 项测试（7 文件）、TypeScript 与生产构建通过。主要文件：shared.tsx、六家 storefront 组件、storefronts.css。未修改商品或购物状态，截图见 `verification/filled-store-entry/address-right-filled.jpg`。

## 用户批注修订：单行 SKU 与第三节留白

- 共用 Hover 浮层改为单行 Flex：颜色组在左、尺码组在右，两组垂直居中。高度从 56px 乘 80% 改为 44.8px，保留 85% 白底与任意顺序 SKU 选择。成功提示居中覆盖同一行，避免压缩高度后溢出；窄画布适度收紧控件宽度与组内间距。
- 用户指定的 Between Reeds 首页章节原有左右留白实际由 padding 提供，从 5% 改为 2.5%；只调整 `.oriental-store`，保留其他章节及三栏比例。901px 窗口下该节左右由约 36.04px 降为 18.02px。
- 实际 901px 首页 72 个浮层均高约 44.8px、颜色左/尺码右且不重叠，店内 12 个同样通过；640px 与 1440px 首页全部 72 个浮层均无组间重叠或越出图片区，无 console warning/error。临时验收标签关闭、viewport 恢复，未购买/试穿/收藏。
- TypeScript 与生产构建通过。主要文件为 commerce.css 和 storefronts.css；实际截图与测量见 `verification/single-line-sku/`。

## 用户批注修订：SKU 任意顺序选择与少量售罄

- 移除商卡、店内及行内详情“先选颜色才能选尺码”的禁用条件；颜色/尺码可按任意顺序选择。先选尺码不自动指定颜色，补选颜色后保留可用尺码；切换到冲突颜色时清空旧尺码。
- 只有真实 available=false 的组合/整色售罄会被禁用，使用 sold out 标签/tooltip、划线尺码及不可用色样样式。仍要求明确选择有效颜色及尺码才能加购，不能为用户任意猜测购买 SKU。
- 演示目录 408 个 SKU 中 401 个可用，仅保留 7 个售罄：01-001/Silver/L、01-005/Silver/One size、02-004 第二色/L、03-002 第二色/L、04-006 第二色/38、05-003 第二色/L、06-005/Sage/One size。其余原售罄演示项改为可用，商品和 SKU ID/价格/素材不变。
- 浏览器实际验证首页 72 张卡在未选色时无禁用尺码，仅两个整色售罄样例禁用色样且均明确标记。A Small Hem 可先选 M（颜色仍未选），再选 Dusty pink，M 保留且 + 可加购。Form & Fold 选 Silver 后仅 L 显示 sold out；详情初始 S/M/L 全可选，先 M 再 Silver 后 Add to bag 可用，L 售罄禁用。
- 新增尺码先选/无隐式购买 SKU/非法选择保护检查，调整少量售罄目录验证。41 项测试（7 文件）、TypeScript 及构建通过，无 console warning/error；未执行加购/收藏/试穿，未修改日常页面状态，临时验收页已关闭。
- 主要文件：selection.ts、useProductPurchase.ts、ProductCard.tsx、ProductDetail.tsx、products.json 与 commerce/catalog 测试。截图与数据见 `verification/sku-selection-flexible/`。

## 用户批注修订：Hover 白底不透明度

- 共用 `.quick-add` 白底改为 `rgb(255 255 255 / 85%)`，首页及店内统一生效；不使用父级 opacity 降低文字或按钮透明度。
- 实际 Hover 验证首页全部 72 张的背景 alpha=0.85，目标浮层 opacity=1、颜色按钮 opacity=1，保留当前购买行为。TypeScript 和生产构建通过，记录见 `verification/hover-opacity/`。

## 用户批注修订：小人头顶默认穿搭重置

- 在 You 小人头顶增加无可见文字的 reload SVG 按钮，带无障碍标签 Reset avatar outfit。按钮随用户小人移动，只在自己的 24px 操作区域接受鼠标输入，访客区仍不拦截商品操作。
- 点击通过独立 Avatar Actions 恢复 initialAvatar：白 T、短裤、基础鞋，无帽子/外套/裙装，清除历史试穿顺序和上一套上下装，并结束当次心形及换装反馈。购物袋与收藏均保留，刷新仍是默认服装；后续加购/试穿继续工作。
- 新增重置后购物袋不变、历史穿搭不复活的状态测试，40 项测试（7 文件）、TypeScript 和生产构建通过。
- 独立 5174 浏览器实测：原穿搭为 Ink 上衣及外套，Bag(1)；点击 reload 后为 Charcoal shorts / White T-shirt / Basic sneakers，无 SKU 图层，Bag(1)。刷新后同样保持默认穿搭与 Bag(1)。按钮无 textContent、位于人物画布上方且可实际点击，console warning/error 为空。
- 仅通过 UI 移除本次验收购买，临时页/5174 服务已关闭，日常 5173 购物/穿搭未动。主要文件为 avatar.ts、AvatarArea.tsx、avatar.css 与 commerce.test.ts；记录和截图见 `verification/avatar-reset/`。此前三项尺寸/文字修订继续保留。

## 用户批注修订：心形尺寸、试穿标题与进店文字

- 所有商品试穿心形由 23px 缩至 18.4px（80%），32px 半透明白色圆底不变；SVG 为块级、Grid 水平垂直居中，并调整 viewBox 的视觉中心。72 个商品图标实测尺寸约 18.398px，圆底 32×32px，图形中心偏差小于 0.02px。
- 首页和店内的共用右栏标题由 Your walk 改为 sidewalk try on，沿用原有全大写 eyebrow 呈现。
- 六家店结尾 Step inside 文字统一 16px、600 字重；边框和入口位置保留。
- 仅调整 HeartIcon.tsx、AvatarArea.tsx、commerce.css、storefronts.css 与文档；TypeScript 和生产构建通过，浏览器实际测量及截图见 `verification/type-heart-refinement/`。没有修改购物/穿搭数据，验收后恢复页面滚动位置。

## 用户批注修订：四列三排、精确间距与心形圆底

- 六家首页和六家店内商品区统一为 4 列 × 3 排，每店 12 个独立 product ID，共 72 件；column-gap=16px、row-gap=24px。1080px 窗口也保持四列，店内详情仍在所选商品所在四件商品行的下方展开。
- 每店原有 8 件及其 SKU 保留，新增 009–012 四件演示商品（衬衫、亚麻裤、蕾丝裙、日常 T 恤），复用有来源记录的本地摄影、通用像素服装和细节占位。首页展示完整 12 件，不复制同一 ID 充数，不增加素材下载或外部运行依赖。原有帽子/半裙仍为可替换 SVG 示意主图。
- 试穿心形统一在图片右上角。最新批注覆盖此前“无 stroke”要求：使用正常 1.5px 等粗描边，默认空心、试穿后纯红实心；32px 圆形白底不透明度 72%，无渐变或阴影。右栏心形继续放大淡出、使用相同红色。
- 1080×852 实测六家首页及六店页面均 12 件、4 列、3 排、16px / 24px；首页无横向溢出或卡片内容溢出。1440×900 首页六店和店内四列保持正确。
- 新增 012 商品详情在第 12 件之后唯一展开，关闭正常；新增 011 试穿后 dress=store-06-product-011 且 Bag(0)。新增 012 选项加购解析为 store-06-product-012-01-s，Bag(1)，UI 移除后恢复 Bag(0)。六店 console warning/error 为空。
- 更新目录唯一性、12 件数量及详情行插入的现有检查；39 项测试（7 文件）、TypeScript 与生产构建通过。日常 5173 状态未修改；临时 5174 服务及验收页已关闭、viewport override 已恢复。
- 主要文件：商品/店铺 JSON、共享网格 CSS、StorePage.tsx / store-detail.css / compact.css、HeartIcon.tsx / commerce.css / avatar.css、目录及详情测试。Master Brief、原有商品价格/SKU 与旧 sidewalk-demo 不变。实际记录与截图见 `verification/four-column-grid/`。

## 用户批注修订：Hero、规则网格与独立试穿

- Hero 标题字号上下限与 vw 比例统一乘 0.9；短文案移至上方并全大写显示 `17 LABELS. SHANGHAI ROOTS.`，CTA 改为 11px 灰字，无下划线或底边。
- 六家首页精选统一使用 FeaturedProducts 两列方图网格，每家仍为 6 件；所有商品无 CSS 灰度、无白框、无错列/旋转/横向滚动。保留品牌介绍、背景、编辑摄影与地址。移除产品散落/入场动画，保留背景及编辑图的轻微视差。按用户最新批注覆盖原 Brief 的不同商品陈列方向。
- 所有首页和店内商卡左上角提供粉色心形，试穿已选 SKU、已选颜色或首个可用款式的示意服装；不增加购物袋。独立 TryOnActions 更新 Avatar State 并发布事件；小人身上 SVG 心形从 0.45 倍放大到 2.4 倍，0.85 秒淡出，可重复触发，减少动态时静态反馈。
- 图下原收藏位置换为 +；未选色/码时展开并聚焦选项，有效颜色/尺码选择后 + 提交。尺码按钮现在仅选择，避免选码后又点 + 重复加购。详情页和全局 Wishlist 保留。移除无关购物商品时保留独立试穿服装。
- 移除介绍区及地址区原有 Explore the store；每家章节结尾只保留一个独立 Step inside 按钮。
- 39 项测试（7 文件）、TypeScript、生产构建通过。新增试穿与加购隔离、非法 SKU、重复心形事件及移除无关商品保留试穿的测试。
- 浏览器 1280px 验证六家商品图均约 448.805px 正方形，两列行对齐、无 CSS 边框或滤镜；首页 36 张与六店共 48 张均有心形/+，购买浮层仍在图片内。店内详情唯一展开及关闭正常，六店无 console warning/error。
- 独立 5174 预览：试穿 Ink 上衣时 Bag(0)，心形 animation=try-on-heart/0.85s；跨店试穿 Blue 裙装时 Bag(2) 不变。Silver/L 禁用，选 Silver/M 后仍 Bag(0)，点击 + 才变 Bag(1)。可见按钮再次加购前后 scrollY 均 2016；首次屏外自动化定位从 1981 到 2016 是浏览器将按钮滚入视野，原始结果保留。UI 移除测试购买后 Bag(0)，未购买的裙装试穿保留。
- 日常 5173 购物状态未修改；临时验收页与 5174 服务已关闭。Master Brief、商品数据、素材路径与旧 sidewalk-demo 不变；没有发布或合并。
- 主要文件：Hero.tsx / hero.css、FeaturedProducts.tsx 与六店组件、ProductCard.tsx / commerce.css、avatar/tryOn.ts / AvatarArea.tsx / avatar.css、commerce.ts 及相关测试。截图与结果见 `verification/street-try-on/`。

## 用户批注修订：图片内购买浮层与访客文字精简

- 删除右侧访客区从 `Simulated visitors` 到店名的可见文字，保留人数、小人、独立吸顶边界与用户行走。无障碍标签和 `data-source=simulated` 继续保留模拟来源。
- 共用 ProductCard 的 56px 购买区移入图片容器，以绝对定位覆盖图片底部。Hover、键盘聚焦和加购反馈沿用统一显示规则；名称、价格、收藏在图下，不再预留图外操作带。此项覆盖历史“图下操作带 / 图片重叠 0”的布局约定。
- 首页 36 张和六家店内各 8 张（共 48 张）均验证浮层位于图片区内；店内浮层底边与图片底边一致。首页实测鼠标 hover=true、focus-within=false 时浮层可见，选择 Blue 后有效 S/M/L 可操作。
- 38 项测试、TypeScript、生产构建通过；六店页面无 console warning/error，购物袋保持 0。截图与记录见 `verification/image-hover/`。

## 用户批注修订：小人区紧凑布局与向下行走

- 访客按原尺寸 80% 显示（25.6×51.2px），集中到右栏上方偏左的 128px 小区域；各店组仍受自己的店铺边界约束，sticky top=144px（Header 80 + 64），离店后下一组接替。不再在下半栏纵向分散。
- 用户角色按原尺寸 70% 显示（44.8×89.6px）。You 与反馈随角色移动；用户沿独立右侧通道，根据整页浏览进度向下行走，上滚反向，停止 280ms 后 idle。加入逐帧步态与轻微身体起伏，不再限制为原来的 ±18px。
- Hero 转场前不累计街道进度。通道按当前窗口/角色尺寸和文档长度计算，限制在视口内，窄窗口将用户通道放到访客组下方；减少动态偏好保留静态角色。
- 实测尺寸约 44.80×89.59 / 25.59×51.20px；下滚 405px 时用户偏移 218.17px，walking/down；停止 idle，上滚到 225px 时偏移回到 121.20px、使用背面步态。桌面到底部用户框 bottom=875.95<900，687px 窗口 bottom=828.09<852，无横向溢出。
- 首页 Still Room → Cut & Matter 时，旧访客组随所属店铺离开（bottom≈80px，被顶端裁切），下一组 top=144px；用户角色从约 y=402 移至 y=522，持续向下而不随店铺换组。
- TypeScript、38 项测试（7 文件）及生产构建通过，无 console warning/error；没有新增购物/收藏数据，临时验收页已关闭。截图与记录见 `verification/avatar-compact/`。

## 用户批注修订：Hero 文案、Walk 入口与店铺访客

- 按最新要求恢复中央两行加粗口号 `Go where your taste takes you.`（taste 为斜体），并补回较小的 `Discover 17 independent fashion labels from Shanghai.`。保留现有 17 张拼贴和 `scroll down to take a walk`，沿用原滚动退场 / 反向还原，不恢复此前眉题。
- 顶部及菜单标题统一改为 `Walk by category` / `Walk by designer`，入口和数据路径不变。
- 将用户自己的 Avatar 与门店访客拆开：自己的角色在整个街道/店内右栏持续 sticky 跟随；六店分别有独立访客块，块高观察对应店铺的真实高度，各自仅在所属店铺内吸顶。离店时原组随边界离开，下一组进入，不再由全局固定访客区直接替换内容。
- 右侧访客轨道不参与中央网格的高度计算；ResizeObserver 同步店铺与详情展开/关闭后的高度。出店时裁切到自己的角色区域下方，防止旧访客经过并覆盖用户角色。布局只在尺寸改变时测量，滚动用局部 rAF 更新裁切，不重渲染整页。
- 实测 Form & Fold 店内滚动时访客 top=406px、自己的区域 top=80px；离店时原组 top=244.10px 且裁去 161.90px，进入 Petal Frequency 后只显示该店组。Still Room → Cut & Matter 同样更换，自己的区域始终 top=80px。
- 557px 窗口中口号/副标题完整位于 x=128–512px；681.5px 滚动时文案 opacity=0，回到 0 时恢复 1。687px 店内无横向溢出；详情展开高度 1854.36→2770px，关闭恢复 1854.36px，访客块同步且不留下空白。
- 38 项测试（7 文件）、TypeScript 与构建通过；独立 QA 页无 warning/error，没有新增购物或收藏数据。日常页面保持运行，后续验收使用独立标签页，未清空购物/收藏数据。截图与记录见 `verification/hero-slogan/`。此前阶段验收 JSON 保留为当时版本的历史证据。

## PHASE 07 交付与整站验收

- 经 PHASE 06 实际滚动、跨店换装与模拟访客验收后，按接续授权完成最后阶段，不增加移动端、手动换装、支付或真实服务。
- 1280 / 1440 / 1920px 保持首页 1:8:1（128/1024/128、144/1152/144、192/1536/192）与店内 9:1。服务条黑底白字，主导航 50px、字标 28px；桌面左栏仍 x=16、12px 字、24px 行距、中心 52%。
- 640–1100px 窄窗口保留所有导航 / 购买入口，侧栏改为自身轨道中的 sticky，避免 viewport fixed 栏挤入商品。店内两列与 JS 行插入位置共用 columns；跨 1100px 断点详情移动到对应行末，已选颜色 / 尺码保留。480px 使用 640px 最小画布横向浏览，不声称提供手机适配。短窗口减少装饰访客数量。
- 修正窄窗口 Hero 对 sticky 左栏的最终几何测量；687px 首张收拢图与真实文字入口中心差约 0.06px。桌面 Hero 在 y=540 时 progress=.4249、矩阵缩放 / 旋转变化，反向回 0 与初始矩阵完全相同；CTA 后首店 top=80、17 图退场，只留下六入口，其余十一图无链接。
- 六种首页布局各 6 件、六店独立页各 8 件，均实际进入并截图；详情从第 2 件 / 第 5 件切换时仍唯一，四列下分别在第 4 / 8 件之后。所有首页操作带高 56px、图片区覆盖 0；店内同样 56px。窄窗口两列详情在第 6 件后插入，第 7 件紧接其后；面板宽等于网格宽。
- `AssetImage` 统一处理 Hero、商品、编辑图、工作室、抽屉与图集的加载失败。6 秒慢图期间及成功后，首件店内图片保持 273.60×342px、卡片 431px、操作带 56px；缺图用中性 SVG 并更新 alt，无几何跳动，行内详情仍可展开。
- 键盘 Skip link 聚焦可聚焦 main，不再添加浏览器 hash 历史。发现旧 `#main-content` 历史返回时 native fragment 覆盖书签的问题，并在 Hero 布局刷新后重施位置；原生复测前后 y=2133。新 Skip 操作 URL 不变。抽屉 Shift-Tab / Tab 循环、Escape 返回入口、详情 Escape 返回原商品均通过。
- 键盘选 Silver，再选择 M 直接两次加购，y=2149、卡片 405.60px 前后相同；L 缺货禁用，不展开详情或抽屉。浏览器返回带锚点的首页恢复正确。品类 Dresses 能直达 Petal Frequency 裙装，收藏 Choose options 能展开对应商品。
- 购物袋 $95×2+$180=$370，增量后 $465，输入 0 有提示并恢复有效数量，再改回 2 得 $370。刷新保持 Bag(3) / Wishlist(1) 与 Red 裙装，跨到 Form & Fold 仍保留。移除裙装恢复 Silver 上衣；仅通过 UI 移除本次测试 SKU / 收藏，QA 与日常预览最终 Bag(0)、Wishlist 空。
- 横向陈列键盘从 20% / 02 移到 40% / 03，能够直接离开到 Still Room；上下滚动仍 walking / down、walking / up，停止 idle。角色 / 访客状态逻辑沿用已验收 PHASE 06，未改为鼠标跟随。
- 独立本机 `scripts/qa-preview.mjs` 基于真实生产文件验证 normal / slow / missing / reduced。减少动态使用同一已构建分支的媒体条件响应映射，未更改 OS 偏好；实测 Hero 静态高 820px、原生滚动、无角色 / 访客动画，横向使用原生 overflow，从 scrollLeft 363 到 726 时页面 y=6765.5 不变，购买仍可见换装且 idle。
- 减少动态实测发现精确 CTA 落在 trigger 零进度时左栏仍隐藏；将进入阈值提前 1px，复测 y=820 / 首店 top=80 时目录立即可见。原始失败与修复后结果均保留，不宣称实际切换了系统媒体偏好。
- 实际素材替换：只复制已有合法本地图、改首件商品 images 的 src / alt / 尺寸，页面即时呈现；随后将商品 JSON 按字节恢复并删除自己创建的临时图片，商品 ID / SKU / 价格 / 用户状态未变。327 条素材 manifest 路径均存在；保留已有素材与历史源文件，删除了无用的左栏隐藏文案节点 / 样式。
- 生产构建将 React / GSAP 与应用分包，最大 256.22kB，应用 159.23kB、motion 113.31kB、runtime .59kB；CSS 36.50kB。37 项测试（7 文件）、TypeScript 与最终构建通过，无 >500kB 包体警告。未宣称总传输字节或帧率有未测量的改进。
- 最终正常生产 / 开发预览刷新后的 console warning/error 均为空；缺图注入时的预期 404 与正常运行分开。未知店铺有可用返回入口。详细记录、主要文件、代表截图与限制位于 `verification/phase-07/`、FINAL_ACCEPTANCE。
- 5174 临时生产验收页与服务已关闭；5173 日常预览保留在 Hero，临时 viewport override 已恢复。Master Brief 与商品数据仍原样，旧 sidewalk-demo 未修改，无发布 / 合并 / 权限变更。七阶段本地实现到此结束。

## PHASE 06 交付与验收（历史记录，现已验收）

- PHASE 05 经实际首页商品进入、跨行切换、关闭与街道返回验收通过后，按接续授权只做 PHASE 06。正式角色参考图仍缺，本阶段使用原创代码绘制的修长像素人物，不能视为参考美术验收；可整体替换，无 Emoji、3D 或大头人物。
- `PixelAvatar` 渲染有共同原点的透明 PNG 层，32×64 像素画布，用户以 2×、访客以 1×整倍数显示。81 个基础/服装/发型图层均有 160×128 atlas：五列（idle + 四步行动作）、两行（向下正面 / 向上背面）。由独立脚本生成，不改商品 ID / SKU / sprite 路径或业务数据。
- `avatarLayers` 从既有独立 Avatar State 解析实际 SKU 的颜色/素材；默认白 T、短裤和鞋。裙装不绘制上下装，外套、鞋、头发、帽子按明确顺序叠加。继续沿用并测试 Commerce 的互斥、替换、回退和独立持久化；成功加购短暂提示 Added to your outfit，没有手动换装或 My Look。
- `useScrollWalk` 使用 passive scroll + 单个 rAF，只更新角色局部 DOM / CSS，不在每次 scroll 重渲染商品。向下 / 向上分别走正面 / 背面帧，最后滚动后 280ms idle；纵向偏移限制 ±18px，横向位置固定，无鼠标跟随。卸载清理 listener / rAF / timer；隐藏标签页停止，减少动态偏好下静态。
- `PresenceProvider` 与 Cart / Avatar 分离，静态模拟快照由数据文件提供。六店分别显示 24 / 18 / 12 / 9 / 21 / 14 here now，均有 Simulated visitors 标识，只绘制三位具有不同穿搭/肤色/发型的访客。当前店铺变化后替换访客，自己的穿搭保留；访客采用错开、有限的行走/idle 周期，无真实服务或人数随机跳变。
- 右栏保持轻量开放，无卡片/游戏面板，整栏不拦截鼠标。1280 / 1440 / 1920px 实测栏宽 128 / 144 / 192px，所有人物矩形均完整留在右侧 10% 内，无页面横向溢出或商品覆盖。
- 浏览器实测下滚 motion=walking / direction=down / frame=50% 0%，停止为 idle / animation=none；上滚 walking / up / 50% 100%，停止 idle / 0% 100%。点击页面左侧空白前后角色 x/y 完全一致。访客的 frame 与有限位移在连续观察中变化。
- 七次详情加购：Silver 上衣、Vermilion 下装、Red 连衣裙、Blue 新上衣、Acid green 外套、Dusty pink 帽、Stone 鞋，逐次可见更换，均无 scrollY 变化、跳页或强制抽屉。裙装取代上下装，新上衣恢复先前下装；刷新后 Bag(7) 与五部位跨品牌穿搭保持，切换六家店铺也完全一致。
- 首页再以 56px 操作带 Quick Add Blue/M 下装，Bag(8)，立即替换下装图层；scrollY=4566.5 前后不变，不展开详情。保留已验收商卡尺寸与图片区不覆盖规则。
- 首页 Petal Frequency 图片原生点击进入、跨行切换、返回后 scrollY 均为 4629、active designer 及穿搭相同。首次 locator 采样从章节标题自动滚至商品后才跳转，因此前后数值不同；原始尝试及原生点击复测均保留在 results.json，不当作应用位置丢失。
- 仅对本次新增的 8 个 SKU 通过购物袋 UI 移除：移除最新下装回退前一条裤子，移除新上衣恢复原裙装，移除裙装恢复先前上下装，最后回到默认白 T / 短裤 / 鞋。测试开始 Bag(0)、Wishlist 空，清理后相同，没有清空存储或覆盖既有用户数据。
- TypeScript、36 项测试（7 文件）和生产构建通过。新增测试覆盖分层顺序/默认服装/裙装互斥与恢复、全部图集尺寸和透明度、方向/偏移边界、六店访客身份及有效衣橱。主 JS 529.26kB，Vite >500kB 包体建议仍在。减少动态分支有实现，当前浏览器工具未提供系统媒体偏好模拟，本轮未宣称视觉实测该分支。
- 验收 JSON、代表截图及测试摘要位于 `verification/phase-06/`。本地预览 5173 保持运行。没有发布、合并、权限变更或旧 Demo 变更；Master Brief 保持原样。停在 PHASE 06 验收，不自行开始 PHASE 07。

## PHASE 05 交付与验收（历史记录，现已验收）

- 按已验收的 PHASE 04 接续授权，只完成独立店铺与行内详情；不实现 PHASE 06 的像素角色、行走、换装绘制或访客。
- 重新实测 ROARINGWILD：点击商品后 URL 仍为首页，完整详情在该行下方展开、推动下一行；观察图集、选项、Add to cart 和关闭入口，没有操作真实购买。参考截图见 `verification/phase-05/roaringwild-inline-reference.jpg`。
- 六家店保持 9:1 两栏、全局 Header 和各品牌颜色/字体；展示品牌、设计师、campaign、独立的工作室示意照片及明确标为虚构的地址。每店 8 件、统一四列，避免重复首页的复杂滚动构图。
- 图片与名称是独立的详情入口。店内在所选商品所在行末之后插入一个跨全网格宽度的面板；切换时替换旧面板，关闭按钮 / Escape 收起并将焦点返回原商品。下一行自然排在面板后，无 PDP 或全屏 modal。
- 面板提供两张数据驱动图片、名称、USD 价格、收藏、颜色/尺码、说明、Materials & care、Size guide、Add to bag。未选颜色/尺码不能购买，缺货组合禁用；共享购买 Hook 继续调用独立 Commerce / Outfit State 和事件。图集第二张仍为原创 SVG 示意，不代表真实 SKU 摄影；尺寸及护理有示意标识。
- 首页商品、品类菜单与收藏 Choose options 使用 `/stores/:slug#product-id-detail` 自动展开；兼容 PHASE 04 的 `#product-id`。店内切换使用 history replace，不堆积返回记录；刷新/直接访问有效锚点可恢复面板，跨店或损坏锚点保留完整网格。
- 浏览器发现旧锚点首次加载时 URL 规范化早于 Router 订阅，面板已开但未滚动；将规范化移至 passive effect，复测首次进入与刷新均聚焦标题，面板顶端为 103.96px（Header 80px + 24px 留白）。保留首次失败与修复后结果，见 `results.json`。
- 六店分别实测第 2 件、第 5 件：每次只有一个面板，分别位于第 4 / 第 8 件之后；第一行详情之后仍是第 5 件。关闭后焦点均回到第 5 件图片。1440px 内容/右栏为 1296/144px，无左目录。
- 1280 / 1440 / 1920px 均四列、无横向溢出，内容/右栏为 1152/128、1296/144、1728/192px；面板宽度始终等于网格宽度。
- 首页原生鼠标加购前后 scrollY=2069、卡片高 405.60px，操作带 56px，与图片重叠 0px；加购不跳页、不展开详情。店内 Quick Add 同样保留既有面板；详情有效加购不强制打开抽屉且位置不变。
- 详情 Silver/L 缺货禁用，选 M 后加购成功；收藏与图集/披露表格可用。跨页并刷新后 Bag(2)/Wishlist(1) 保留；三次同 SKU 加购合并为 Silver/M ×3，购物袋小计 $285。Outfit State 的换装/持久化继续由已有单元测试验证，未宣称可见 Avatar 已实现。
- 从首页图片进入、切换至另一行后 Browser Back 恢复 2069px 与 Form & Fold；Forward 恢复第 6 件详情；Back to the street 再次恢复 2069px。测试产生的购物袋与收藏通过 UI 清理为 Bag(0)/Wishlist 空。
- `npm run check`：TypeScript 与 31 项测试（6 文件）通过；新测试覆盖六店全部 48 件的唯一面板/行顺序、兼容链接、无效目标与入口边界。`npm run build` 通过，主 JS 524.92kB；仍有 Vite >500kB 的体积建议。无新依赖、无 API 变更。
- 浏览器结果及截图位于 `verification/phase-05/`。本地 5173 预览保持运行；没有发布、合并、修改权限或触碰旧 `sidewalk-demo`。Master Brief 保持原样。停在 PHASE 05 验收，不自动启动下一阶段。

## PHASE 04 交付与验收（历史记录，现已验收）

- 实际重新打开 Rouje Dresses，关闭地区浮层，使用真实鼠标/滚动定位观察 Hover：图片区域出现颜色与尺码，移入尺码区后仍保持展开。未点击真实站点的尺码购买按钮，未更改真实购物车。参考截图与观察边界见 REFERENCE_NOTES。
- 新 ProductCard 替换只读 ProductPreview。六种首页构图和六个店内网格共用同一 SKU、收藏与购买逻辑，原图片比例、错落、sticky 和 scroll choreography 保留。
- 最新 Hover 按用户反馈改为图片下方 56px 的两行窄操作带：色样居中第一排，尺码居中第二排；字号 11px、色样直径 12px、按钮 22px 高、行间距 4px。商品名、价格、收藏位于操作带下方。操作带固定预留高度，Hover 不改变卡片或图片尺寸。
- 未选择颜色时尺码按钮均禁用；明确选色后，点击有效尺码直接 Quick Add，无第三行大按钮。无效/缺货组合不可加购；颜色改变导致原尺码缺货时清除尺码。成功反馈 Added to bag 显示在窄操作带内，并更新全局数量，不强制打开抽屉。
- Bag / Wishlist 使用右侧原生 modal dialog 抽屉，支持 Escape、遮罩关闭、焦点约束/返回与背景滚动锁定。购物袋显示品牌、商品、颜色、尺码、数量、行金额与 USD 小计，可增减/直接输入数量及移除。无效数量会回退并显示提示。
- 收藏在首页/店内/抽屉同步，支持移除、空状态及 Choose options 进入对应店内商品位置。Account 保留简单演示入口。
- `state/commerce/commerce.ts` 统一调用购物车与 Outfit 状态，只有有效加购才发布 typed ItemAddedEvent。`subscribeToAdds` 留给 PHASE 06 动画订阅；状态仍分别持久化。
- `state/avatar/outfit.ts` 实现最近加购替换、跨品牌组合、连衣裙覆盖上下装、退出裙装恢复未替换的独立服装，以及移除商品后按剩余加购顺序回退。数量修改不重新装备其他商品。
- 横向陈列的键盘焦点实测发现裁切问题并修复：Tab 进入商品选项时会将完整商品带到可视区，避免原生横向偏移与 GSAP 变换叠加；鼠标选项操作不触发该跳转。
- 额外完成原生 Tab / Shift-Tab 焦点边界处理，移除最后一件商品后焦点返回抽屉关闭按钮；抽屉采用固定几何和轻微透明度入场，避免操作目标在入场时移动。1280px 实测抽屉宽 480px，右边界恰为 1280px，空状态 Tab 能循环回 Close Bag。
- 最新窄操作带实测：首页六种陈列、六个店内网格均为 56px 带高，与图片区覆盖高度均为 0px；每个店内网格 8 件商品，字号均 11px。默认预留带空间以保证 Hover 无布局跳动。详见 `verification/phase-04/compact-band-results.json`。
- 缺货 Silver/L 禁用，未选色不能触发尺码加购。原生鼠标点击 M 加购前后 scrollY=2069、卡片高 405.60px、图片高 317.60px 均不变；横向布局键盘加购前后 scrollY=7512 不变。两次加购均不跳页、不打开抽屉。同 SKU 合并、小计与移除逻辑沿用已验证的共享 Commerce 层。
- 抽屉功能此前实测 $95×2+$155=$345，数量编辑、无效数量、刷新保留和跨品牌明细正常；该部分未因窄操作带修订而改变。
- 刷新后 Bag(2)/Wishlist(1) 保留；收藏进入店内定位为 Header 下约 24px，8 件商品共用购买控件。六种布局的购买层均可见，拼贴完成后变换为 identity，lookbook 遮罩完成揭示。
- 开发热更新在扩充 useHorizontalCollection 的 Hook 时曾留下 Hook 顺序历史错误日志；已完整刷新后完成全部后续 UI 验收。修改 Hook 结构或共享状态后应刷新预览，生产构建不依赖热更新状态。
- TypeScript、26 项测试（5 文件）与生产构建通过；记录与截图位于 `verification/phase-04/`。主 JS 约 520kB，Vite 仍提示包体大小建议。减少动态效果分支没有浏览器媒体模拟入口，未宣称完成其视觉实测。
- 验收产生的示例加购与收藏已经通过 UI 清理，最终恢复 Bag(0) 与空 Wishlist；截图保留功能验收过程。
- 按最新跟进要求，完成本地修订后停在 PHASE 04 验收点，等待用户检查预览，不自动进入 PHASE 05。
- 本阶段不实现行内详情、自动展开详情或像素角色绘制/动画；它们属于 PHASE 05/06。原购物数据键及 Master Brief 内容保留，不修改旧 sidewalk-demo。

## Hero 文案与字标修订（用户批注）

- 移除 Hero 中央眉题、headline 与介绍文案，保留 17 张图片及滚动转场。
- CTA 改为 `scroll down to take a walk`，保留进入首店的操作；提示单独位于首屏中下部。
- Header Sidewalk 字标从 36px 等比例缩小为 28px 高，字距同步缩放，主导航仍为 50px。
- 浏览器实测字标高度 28px、宽度约 98.85px；移除文案节点为零，Hero 保留 17 张图片。截图：`verification/phase-03/hero-copy-revision.jpg`。

## PHASE 03 交付与验收

- 六家店使用六个独立组件，按 `layoutType` 登记；移除共用占位模板，仍复用 ProductPreview 和数据/状态基础。
- Form & Fold：单色摄影、正方形低密度三列网格，按组克制入场。
- Petal Frequency：原创大花型平铺至整个视口，粉/蓝/红配色、白色衬底与错落商品；背景和前景轻微视差。
- Between Reeds：非对称留白、面料细节、纵向滚动驱动横向陈列；提供前后按钮、方向键、浏览进度。继续纵向滚动即可离开。
- Still Room：左侧摄影/设计师介绍短暂 sticky，右侧精选作品与编辑手记自然经过。
- Cut & Matter：钴蓝/酸绿、不同尺寸图片、错位局部叠加；图片由不同方向组装，结束时回到无旋转的稳定商品位置。
- A Small Hem：粉/鼠尾草绿/奶油色、摄影与面料叠放、产品及设计手记交织，滚动逐步揭示 lookbook 页面。
- 每店 6 件核心商品，包含设计师介绍、明确标为虚构的线下地址、示意店铺摄影和 Explore the store 入口。品牌专属文字全部集中于 Store.editorial。
- 小号目录文字保持完整对比度，当前品牌用下划线标识；Petal Frequency 的小字蓝色略加深以保证粉底上的阅读。
- 商品主图采用本地示意摄影，原占位细节图/未精选商品保留；来源、作者、许可见共享产品 sources.json 与 ASSET_GUIDE。照片不代表实际 SKU 或真实品牌。
- 动画通过 GSAP matchMedia 管理生命周期；减少动态效果时无入场/视差/组装动画，第三家改为原生横向浏览。
- 用户最新截图覆盖此前“左下角”的笼统描述：导航固定左边距 16px，整组中心位于视口高度 52%，12px 等宽字体，24px 行距，无额外目录标题。Hero 仍读取真实导航几何收拢。
- 用户补充顶部要求：30px 服务文案条始终黑底白字；主导航为 50px，总 Header 为 80px；移除中间文案，新增品类/设计师浏览入口；收藏/账户/购物袋改为带可访问名称的线性图标。
- 品类菜单按类别提供六家品牌入口，直达对应店内商品；设计师菜单直达六家店。入口使用现有只读商品，不提前实现购买或详情功能。
- 浏览器验证：主导航 50px、服务条 30px，黑底 rgb(0,0,0)/白字 rgb(255,255,255)；1280/1440/1920px 无页面横向溢出，六项目录均 24px 高、左边距 16px。品类跳转目标位于 Header 下 24px，返回街道误差 0.5px；三个图标弹层与 Escape 关闭均正常。
- 减少动态效果分支由样式/生命周期逻辑实现；当前浏览器工具没有媒体偏好模拟入口，该分支未做浏览器视觉验收。
- TypeScript、17 项测试（4 文件）、生产构建通过。浏览器记录与截图放在 `verification/phase-03/`。生产构建有约 510kB 主包的 Vite 体积提示，未影响构建。

## PHASE 02 历史交付与验收（导航尺寸已由 PHASE 03 更新）

- 重新实测 Shopify Summer 2025 和 Fall 2026：左侧导航的视口坐标在滚动前后不变，背景形成全视口环境，详见 `REFERENCE_NOTES.md`。
- 17 个独立、本地的 WebP 图像组成首屏 editorial collage；真实时装/面料/空间摄影的来源与免费许可记录在 `public/assets/hero/sources.json`。当前是示意摄影，尚非用户真实品牌素材。
- Hero 使用 CSS sticky 场景 + GSAP ScrollTrigger。图片位移、旋转、缩放、文案退场、背景混合与首店入场都由 `scrub: true` 直接绑定原生滚动；无 wheel 拦截、强制 snapping 或定时播放。
- 六张映射图按照六个实际文字入口的位置收拢、缩小并交接；十一张氛围图缩小退场，始终不生成无效链接。Take a walk 平滑进入第一店铺；向上滚动可完整还原。
- 导航/Avatar 内部区域为 viewport fixed，保留 1:8:1 内容空间。每个导航项预留两行高度，避免 active 字重变化或换行挤动其他入口。
- 当前章节背景覆盖整视口并延伸到 Header 与两侧区域，商品卡片仍保留自身图片背景；二级页继续 9:1，并使用对应品牌全视口底色。
- `prefers-reduced-motion` 使用静态 collage + 普通纵向浏览，不执行收拢、sticky 过渡和首店入场动画。提供生命周期清理和 resize 重新测量。当前浏览器工具没有媒体偏好模拟入口，因此这一分支未做浏览器视觉实测。
- 浏览器实测 17 图全部加载，1280/1440/1920px 无横向溢出且三栏比例正确。滚动至 540px 时 progress=0.4344，照片的 transform 明显变化；反向回到 0px 时 transform 与初始值一致。
- CTA 后第一店铺顶端为 98.09px，Header 为 98px；导航内层从 scrollY=1243 到 1783 均保持 x=0、y=98、width=144px。最终只有六入口且 Hero 图全部退场。
- Pink 章节实测 fixed 全屏底层为 `rgb(235,172,204)`、四侧 inset=0、opacity=1，内容区与左右轨道自身均透明。店内刷新并返回时 scrollY=3115、active=Petal Frequency 保持一致。
- 1280px 实测切换全部六家店铺，六个链接的视口 y 坐标始终为 194、247.80、301.59、355.39、409.19、462.98px。滚动停在 progress=0.5792 时进度保持不变；首店 Hero 交接后 Explore 入口可直接点击，没有隐形 Hero 层挡住操作。
- `npm run check`：15 项测试通过；`npm run build`：TypeScript 与生产构建通过。浏览器验收记录、首屏/转场/整页底色截图放在 `verification/phase-02/`。
- 本阶段修改集中在 Hero 组件/滚动编排、共享 PageSurface、固定侧栏样式、Hero 数据/素材，以及相关指南。六店的独立构图、商品购买、详情与 Avatar 渲染未提前实现。

## PHASE 01 交付记录

- 根目录建立 React / TypeScript / Vite / React Router 应用，与旧 `sidewalk-demo/` 分离。
- 全局 Announcement Bar、固定 Header、Logo 返回 Hero、三个可用基础占位入口，支持 Escape 关闭和原生焦点约束。
- `/` 的六店街道为 1:8:1；`/stores/:slug` 为 9:1，左目录消失，Avatar 空间保留。
- 六品牌文字导航平滑滚动、自动 active state；不在每次滚动中触发整页 React 更新，监听和 rAF 正确清理。
- Back to the street 恢复街道位置与 active designer；浏览器 Back 同样恢复；店内刷新后仍可返回。Logo 明确返回 Hero。
- 六家原创虚拟品牌，每家 8 件商品（6 件首页精选）；17 个独立 Hero 条目，其中 6 个有效品牌映射、11 个 null 氛围映射。
- 完整 Store / Product / Variant / AvatarSlot 类型与独立 JSON 数据，所有图片和 sprite 通过数据层引用。
- Cart、Wishlist、Avatar 分域存储并使用各自 LocalStorage key；浏览状态/SessionStorage 书签与购物状态分离，损坏或受限存储回退内存状态。
- 基础购物车增删改/数量金额 API、收藏 toggle API、穿搭初始化与校验边界。没有挂接商品购买 UI 或自动换装。
- 原创本地 SVG 占位素材、32×64 透明 PNG 映射 fixtures、素材来源 manifest、素材替换指南。

## PHASE 01 验收与修复记录

- `npm run build`：TypeScript 检查与 Vite 生产构建通过。
- `npm test`：两份测试文件，11 项通过；覆盖目录/ID/SKU 唯一性、全部素材路径、Hero 六入口、透明 sprite、无效 SKU、数量金额、三个域独立恢复及损坏/受限存储。
- 浏览器验证六个品牌入口、每店 8 件商品、左侧目录移除、右侧区域保留。
- 实测首页 1280/1440/1920px 三栏宽度分别为 128/1024/128、144/1152/144、192/1536/192；店内分别为 1152/128、1296/144、1728/192，无横向溢出。
- 店内刷新再返回时，稳定街道位置恢复误差小于 2px，active designer 保留。
- 修复 Logo 访问留下 history state 导致浏览器 Back 回到 Hero 的问题，并重新验证。
- Wishlist、Account、Bag 基础对话框与 Escape 正常；浏览器未捕获应用 console warning/error。
- 详细浏览器记录与截图放在 `verification/phase-01/`。最初一次位置比较在 smooth-scroll 尚未结束时采样，之后使用稳定位置重测通过，保留过程记录以避免误读。
- 用户中断后浏览器连接持续超时；补充的手动向上滚动回归、未知店铺路由、最终图片加载检查及首页截图未完成。此前已通过的验收结果保留在 `results.json`，未把补充检查计为通过。最终 `npm run check && npm run build` 再次通过。

## 当前限制与下一阶段边界

七阶段本地实现与整站验收已完成。后续仅按新的用户指示调整，不再自动开启阶段。商品照片 / 规格与品牌、地址仍为示意，像素角色是缺少正式参考时按授权制作的原创可替换美术；访客明确为模拟。未接真实登录、交易或在线服务，未发布。

减少动态已通过生产分支的本地响应映射进行实际 UI 验证，系统偏好切换 / 跨浏览器和设备的正式认证不在此次结论内。窄于 640px 采用横向最小画布，不是移动端页面。最终边界与替换入口见 FINAL_ACCEPTANCE / ASSET_GUIDE。

根目录原先没有 Git；本次没有初始化或修改旧 Demo 的 Git 仓库，因此没有阶段 commit。后续若启用新项目 Git，应仅提交新项目及根目录文档，并排除旧 Demo 和本地缓存。

## 本地预览与接续

根目录执行 `npm ci`（首次），然后 `npm run dev`，访问 <http://127.0.0.1:5173/>。`npm run build` 输出根目录 `dist/`；先停止 dev，再用 `npm run preview` 查看构建结果。

每个后续任务开始先读 `MASTER_BRIEF.md`，检查本文件及现有实现，明确用户指定阶段的范围。下一阶段不自动启动。后续更新共享数据/状态模块后若开发热更新的旧状态与新模块不一致，刷新本地页面再验收；生产构建不依赖热更新。
