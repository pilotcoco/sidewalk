# Sidewalk Asset Guide — PHASE 01–07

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


## 当前展示修订

Medium Well 的原图 Pattern 保持不变，以 `storefrontPresentation.json` 中 `backgroundPatternOpacity: 0.5` 控制独立花纹图层。首页与店内均保留白色底层，正文和商品不一起变透明。Medium Well／CDOU 设置 `centeredEntry: true`；SQUARE CIRCLE 使用 `textLogo: true`。品牌采集重新导入会保留这些配置。

房屋素材、透明边缘及人物／小狗未作修改。咖啡店增加与其他房屋相同的悬停缩放和向左收拢，但不生成第六个品牌入口。提示字体为 Georgia 700、27–36px；首屏人物 43.008×86.016px，短窗口同步保留 1.2 倍比例，12 秒左右巡走，滚动交接时逐渐收敛巡走幅度。

页脚八人仅调整展示尺寸为 38.4×76.8px，素材不变，人群宽度为内容区 60%。右栏角色的最大行走位置由页脚人物脚线约束，其他页面没有页脚时保留原有行走路径。全部动效继续尊重减少动态偏好。


## 当前 Hero：用户原图裁切房屋

原图：`/Users/qixiaoyin/Desktop/Frame 2147224363.png`（5600×1384 RGBA）。只做裁切，无重绘／重采样；六份 WebP 的解码 RGBA 均与原区域逐字节相同，人物、透明边缘及肉铺的小狗完整保留。全部 3,350,050 个非透明像素均被覆盖。原图 SHA256、裁切框、各输出校验值和验证结果见 `public/assets/hero-houses/provenance.json`，总计 3,385,788 字节。

六栋依次为 butcher、stationery、boutique、gift、bookstore、cafe。`src/data/heroHouses.json` 保存各自路径、原始裁切尺寸及屋顶位置；共用纵向透明画布，按原比例显示，不裁去房外人物。前五栋按 `src/data/storeOrder.json` 绑定品牌，最后咖啡店无链接、无 Tab 焦点。旧 `src/data/hero.json` 仅归档，不再参与运行时渲染；品牌和商品图片继续正常使用。

复现裁切需具备 Pillow + WebP 的 Python 环境：

```sh
python3 scripts/crop-hero-houses.py '/Users/qixiaoyin/Desktop/Frame 2147224363.png'
```

脚本校验原图 SHA256 和尺寸，再校验每栋输出 RGBA 以及全部非透明像素数量。不会写回桌面原图。重新导入品牌目录时使用同一店序配置，不改变任何稳定 ID、SKU 和商品归属；背景／Pattern 仍以 `storefrontPresentation.json` 的 slug 为键。


## 最新：CDOU 十条指定采集与独立章节背景

当前 CDOU 唯一展示来源是 `data/cdou-capture/preview.html` / `products.json` / `catalog.json`：保持指定 10 条顺序，A4 首位、A7 第十位。76 张已裁为 1:1 的图片按 SHA 核对并原样复制到 `public/assets/brands/cdou-selected/`，不改采集包、桌面原图或其他品牌素材。主图为每条笔记首图；详情包含该条完整笔记图和已捕获商品图；首页、店内、分类均引用同一运行时商品。

A4 / A7 各保留 12 组真实颜色分类 × 尺码，常规价 ¥590；会员价 ¥580 的条件保留在原采集包，不作为无条件价。网页未给 SKU 编码、variant ID、库存数量，对应来源字段继续为空；内部选择键不冒充商家编码。另 8 条明确为补拟名称／演示价格、没有真实 SKU，继续不可购买。

本次目录合计 130 条（92 真实 / 38 演示），582 组真实采集规格。旧 CDOU 数据保存在 `src/data/legacy/cdou-before-selected.json`，仅服务旧购物袋、收藏和穿搭读取，退休条目不可新增购买，不进入现行分类和网格；一条旧牛仔裤误归上衣的数据在读入时局部改到下装，保留其他服装，不重写原始存储。Hero 的 17 图保持原字节，普通导入不会重建；只有显式 `--refresh-hero` 才重新选图。

CDOU 专属 Pattern 在采集目录、已有本机素材和明确归属的先前素材中均未找到。当前使用独立原创 `public/assets/campaigns/cdou-denim-placeholder.svg`，状态为**临时占位**，不是品牌官方图案；来源说明在同目录 `cdou-pattern-provenance.json`。白底上以 96px 原比例平铺，未借用 Medium Well 专属图。

收到专属图后：保存到 `public/assets/campaigns/`，更新 `src/data/storefrontPresentation.json` 的 `cdou.backgroundPattern`（及可选 `backgroundPatternSize`），运行 `python3 scripts/import-brand-capture.py`。其他品牌配置和 Hero 不变。各首页章节只在自身垂直边界内铺满浏览器宽，独立店页使用同款背景，分类页和首页页脚保持中性。以下为历史来源说明。

## 当前主视觉：用户提供的原图

四家开场采用桌面的 `roaringwild.png`、`rarelyalike.png`、`squarecircle.png`、`mediumwell.png`；Medium Well 花纹来自 `image 105.png`（2094×1440 RGBA，透明底）。原样复制到 `public/assets/campaigns/`，不裁切或拉伸；原始路径、尺寸、SHA-256 在同目录 `provenance.json`。桌面新提供的 Medium Well 图片为 1194×1082，以该文件内容为准。

`src/data/storefrontPresentation.json` 记录主视觉、背景色、花纹及指定居中入口；`scripts/import-brand-capture.py` 导入时合并这些展示覆盖，不修改原始采集库。页脚八人使用 `footerVisitors.json` 声明的已有服装 atlas，和用户穿搭、SKU、库存无关；用户向左看的头部为原创代码 SVG，原始位图未修改。

## 当前素材：五家采集品牌

当前以 `data/brand-capture` 为来源，通过 `python3 scripts/import-brand-capture.py` 生成 `src/data/stores/stores.json`、`src/data/products/products.json`、`src/data/hero.json`。映射为 store-01 ROARINGWILD、store-02 Rarely Alike、store-03 CDOU、store-04 SQUARE CIRCLE、store-05 Medium Well；第六家已从当前目录移除。原始采集文件不改，旧演示数据归档于 `data/demo-catalog-before-capture.json`。

150 条记录与全部图库直接引用 `public/assets/brands/<brand-id>/`；每家首页选 12 件，店内包含 30 条。Hero 的 17 张图也使用真实采集素材。尺寸来自采集的解码元数据，来源、原始 SKU 编码与变体 ID 保留在规范化数据中。素材原链接、校验值及使用范围仍以 `data/brand-capture/assets.json` 和 README 为准，下载不等于品牌授权。

三家官网与 CDOU 链接商品共 570 组规格按采集值保留，不继续使用原 408 个演示 SKU / 7 个售罄样例。59 条笔记缺少规格，内部只生成标记为 isPreview 的试穿标识，无法加购，不冒充品牌 SKU；名称与 CNY 价格维持补拟标记。原币种不换算，变体单价单独保存，购物袋按币种分别小计。

像素层继续复用已有 PNG / atlas 调色示意，不声称与实物版型一致；配饰不强行映射为其他服装。心形点击记录独立持久化，SVG 心形与细加号均为代码素材。首屏小人35.84×71.68px，滚动交接后的用户角色仍44.8×89.6px；不修改原始位图。

没有采集到真实实体店地址或照片时，以品牌资料 / 官方来源区替代虚构门店；材料、护理、尺寸缺失时留明确信息，不填演示测量。以下章节为历史资产说明，不能覆盖当前来源与数量。

## 当前商品呈现与试穿

SKU 选择允许任意顺序，未选颜色不禁用尺码；只有数据中 `available=false` 的实际售罄选项禁用。当前 408 个 SKU 仅保留 7 个售罄示例，其余可选；未来真实库存仍通过 variants.available 替换，不在组件中写商品特例。

首页图片统一 1:1 object-fit 裁切，无 CSS 灰度和白框。首页与店内均四列三排、每店 12 件，横向 16px / 纵向 24px。新增 009–012 演示商品复用本地有来源记录的 shared/products 摄影、原有同品类细节 SVG 和双色服装 sprite；SKU ID 独立，未重复商品 ID 充数。原 005 帽子与 008 半裙继续使用 SVG 示意主图，可按原数据流程换图。

右上心形使用正常 1.5px SVG 描边；图标从 23px 缩至 18.4px，在不变的 32px、72% 不透明度白色圆底中居中，默认空心、试穿后红色实心。使用已有 SKU 的 avatarSprite 试穿，有选项优先采用选项，否则首个可用款式示意；不产生购物记录。图下 + 要求有效颜色/尺码才加购。试穿与加购仍使用原分层 PNG，心形为代码 SVG，无新增位图资源。

## PHASE 07 素材替换与加载验收

`src/components/media/AssetImage.tsx` 保留 src 数据入口与原始 width / height，加载失败时显示统一 `public/assets/shared/image-unavailable.svg`。Hero、商卡、编辑图、店铺、抽屉和详情图集均使用它；失败不会改写商品或 SKU。像素 atlas 仍由独立图层系统读取，素材路径在构建测试中校验。

已实际验证：复制现有合法本地 WebP 至临时路径，只修改首件商品 images 的 src / alt / 实际尺寸，开发预览正确更新主图及说明，组件没有改动。验收后商品 JSON 按字节恢复，临时文件移除；截图在 `verification/phase-07/asset-replacement-check.jpg`。慢图 6 秒 / 404 都保持卡片和操作带尺寸；正式替换仍按下方步骤提交数据与来源记录。

图片与角色仍是示意素材；正式照片、护理、尺码、门店地址与人物参考到位时必须按其实际内容更新，不能将当前虚构说明当真实规格。总 manifest 的 327 个路径已逐一检查存在。不要直接运行 PHASE 01 的全量 reset 脚本覆盖现有内容。

## PHASE 05 详情素材与规格

行内图集直接读取 `Product.images`，默认第一张，缩略图可切换。当前每件两张：示意摄影/原占位主图及原创 `detail.svg`。第二张是图形研究样本，不是实际商品细节摄影。真实交付时替换为同一 SKU 的多角度/细节图，并同步 alt、尺寸与来源记录；无需修改详情组件。

描述、material、careInstructions、sizeGuide 全部来自商品 JSON。本阶段修正英文描述及示意尺寸，保留 IDs、价格、SKU、图片与 Avatar 映射。尺码数据标为 Illustrative measurements，不能作为真实品牌销售规格。店铺介绍分别使用 heroImage 与 physicalStoreImage，照片、设计师及地址仍为虚拟演示内容。

## PHASE 03 商品与编辑摄影

新增 12 张 900×1125 本地 WebP，位于 `public/assets/shared/products/`，共约 2.1MB。逐图来源、作者与 Unsplash License 记录在同目录 `sources.json` 和总 manifest。`scripts/fetch-storefront-assets.py` 为手动素材工具，不参与启动或构建。蒸汽机占比过大的 shirt-05 不用于当前商品主图，其来源记录保留。

六家首页精选商品使用共享示意摄影及已有 Hero 摄影；品牌摄影、面料与店铺照片直接复用已有本地文件，不复制资源。图片仅示意服装/氛围，不代表实际 SKU、设计师肖像、真实上海门店或品牌代言。未精选商品与 detail.svg 保留原占位样本，未来真实素材替换只需修改 JSON。

店铺文字集中在 `Store.editorial`：headline、collectionTitle、imageCaption、signoff、notes。独立布局按 layoutType 注册，图片和品牌专属文字都不硬编码在组件中。Store 02 的原创 pattern.svg 现在平铺在固定全屏背景层，并参与轻微视差。

## PHASE 02 Hero 素材更新

Hero 现在使用 **17 张不同的本地 WebP 摄影图**，路径为 `public/assets/hero/hero-01.webp` 至 `hero-17.webp`，均为 720×960px，总体积约 1.9MB。它们来自已检查免费许可标记的 Unsplash 公共图片页，用于示意时装、面料与店铺氛围，并非虚拟品牌的真实商品、代言或上海门店记录。

逐张作者、原始页面、下载 URL、许可链接、用途和文件大小记录在 `public/assets/hero/sources.json`，同时登记于总素材 manifest。Hero 不在运行时请求 Unsplash。`scripts/fetch-hero-assets.py` 仅供明确需要重新下载这些已选素材时手动运行；不是构建步骤。下载器只保存独立图像，不生成一张整幅拼贴。

替换素材时改 `src/data/hero.json` 中的 `src`、`alt`、实际 `width`/`height`，并更新来源记录；更改 `composition.x/y`（百分比中心）、`width`（相对视口百分比）、`aspectRatio`、`rotation` 和 `scale` 可调整单图构图，无需更改组件或动画代码。前六张仍一对一映射六个稳定 store ID，后十一张的 storeId 仍为 null。

Hero 01–06 通过各自目标品牌的真实导航位置收拢；Hero 07–17 只参与构图并退场，不生成链接。初始六张映射图以高优先级加载，其余图片 eager 加载，以保证完整首屏；不要在该拼贴内使用随机图片接口。

**以下 PHASE 01 图形素材为历史占位说明。** 原 SVG 被保留便于追溯，但 Hero 不再引用它们。PHASE 01 的 reset 生成器发现 `hero/sources.json` 后会立即退出，防止覆盖现有摄影配置与来源记录；新增/替换素材应直接编辑数据。

## 素材来源与边界

PHASE 01 图形由 `scripts/create-placeholder-assets.py` 在本项目中用几何路径、矩形和颜色创建。部分商品细节/未精选商品仍使用 PHASE 01 原创样本；Avatar 已在 PHASE 06 更新为新的原创像素图层 / 图集；Hero、店铺与精选主图已按上文替换为有来源记录的摄影。`public/assets/manifest.json` 逐文件记录来源/生成方式。商品与 Avatar 样本仍不是最终摄影或经美术验收的角色素材。

可手动运行 `python3 scripts/create-placeholder-assets.py` 重新生成 fixtures。**该脚本会覆盖占位数据和同名素材；交付真实素材后不要直接重跑。** 构建、启动与正常替换素材均无需 Python。

## 六店素材目录

文件名以稳定 ID 为依据，修改展示名称无需重命名路径。

| Store ID | 虚拟品牌 | 目录 |
|---|---|---|
| store-01 | Form & Fold | `public/assets/stores/store-01/` |
| store-02 | Petal Frequency | `public/assets/stores/store-02/` |
| store-03 | Between Reeds | `public/assets/stores/store-03/` |
| store-04 | Still Room | `public/assets/stores/store-04/` |
| store-05 | Cut & Matter | `public/assets/stores/store-05/` |
| store-06 | A Small Hem | `public/assets/stores/store-06/` |

以下为 PHASE 01 原始占位文件，当前实际引用以 JSON 为准；六店已有独立构图：

| 文件或路径 | 用途 | 当前尺寸 | 真实替换建议 |
|---|---|---|---|
| `storefront.svg` | 品牌主视觉，Store.heroImage | 900×600 | 3:2，1800×1200 WebP |
| `lookbook/study-01.svg` | Store.lookbookImages，后续编辑式内容预留 | 600×750 | 4:5，1200×1500 WebP |
| `physical-store/studio.svg` | 首页线下店铺占位插图 | 900×600 | 3:2，1800×1200 WebP |
| `products/product-001/` 至 `product-008/` 的 `main.svg` | 商品列表主图 | 600×750 | 4:5，1200×1500 WebP；先锋店后续可裁为 1:1 |
| 同目录 `detail.svg` | 细节图，已用于行内详情图集 | 600×750 | 4:5，1200×1500 WebP |
| `textures/pattern.svg`（仅 store-02） | 已用于全屏平铺背景 | 160×160 | 可无缝平铺 SVG 或本地纹理 |

所有当前图像的具体用途可通过 `src/data/stores/stores.json`、`src/data/products/products.json` 和 `src/data/hero.json` 查到。图片对象包含 `src`、`alt`、`width`、`height`；设置真实像素尺寸可避免加载后的布局跳动。URL 从 `/assets/` 开始，磁盘文件位于 `public/assets/`。

## Hero 映射

`src/data/hero.json` 配置 17 个独立文件；当前使用上文的 WebP 摄影，历史 SVG 为 600×750 原创图形。未来替换为真实品牌素材时可使用约 1200×1500 的 WebP，允许依据构图调整比例并同步更新尺寸。

| Hero | storeId | 角色 |
|---|---|---|
| hero-01 | store-01 | 可访问品牌映射 |
| hero-02 | store-02 | 可访问品牌映射 |
| hero-03 | store-03 | 可访问品牌映射 |
| hero-04 | store-04 | 可访问品牌映射 |
| hero-05 | store-05 | 可访问品牌映射 |
| hero-06 | store-06 | 可访问品牌映射 |
| hero-07 至 hero-17 | null | 氛围图，不生成导航入口 |

`composition` 参数由 PHASE 02 的 Hero 动画消费；左侧目录始终从六店数据生成。

## 替换商品图片

1. 将有使用权的图片放入对应 `products/product-XXX/`，例如 `main.webp`。
2. 在 `src/data/products/products.json` 中找到稳定 product ID，只修改 `images` 对应条目的路径、英文 alt 与实际尺寸。
3. 同时更新素材来源记录。不修改 `ProductCard` 或页面组件，不将 URL 写入组件。
4. 运行 `npm run check` 与 `npm run build`，刷新预览确认实际效果。

品牌主视觉、介绍、地址和店铺摄影在 `src/data/stores/stores.json` 修改。真实内容到位后核实来源、地址与授权，并同步调整虚拟标记；不要将尚未确认的占位地址当作真实门店展示。

## 增加商品

1. 使用新的稳定 ID，例如 `store-01-product-009`；不要复用已有 ID。
2. 添加 Product 的名称、描述、category、USD 价格、images、面料/护理说明、sizeGuide、variants、avatarSlot 和 isDemo。
3. 每个 variant 使用全局唯一 skuId，提供 color、colorHex、size、available、avatarSprite。相同颜色的不同尺码可以共用 sprite；不同颜色应有不同素材。
4. 在所属 Store 的 `productIds` 中登记；首页展示时再放入 `featuredProductIds`（当前每店 12 件，四列三排）。不要在页面组件里维护另一份商品列表。
5. 添加本地素材，更新来源记录并运行检查。测试中当前数量断言是 PHASE 01 fixture 基线，扩大目录时应相应调整。

## 店铺背景与 Pattern

品牌配置包含 `backgroundColor`、`foregroundColor`、`backgroundPattern`、`theme`、`artDirection`、`layoutType`、`animationType`。PHASE 03 已应用独立布局、pattern、字体差异与滚动编排。不要通过重命名品牌来选择 CSS。后续可按 `layoutType` 使用独立店铺组件，商品购买逻辑仍共用。

## Avatar Sprite 与动画图集替换（PHASE 06）

`src/data/avatar.ts` 集中引用默认 body、hair、白 T、短裤、鞋子。`avatars/reference/` 仍预留正式人物参考，当前未提供；本阶段按授权用原创代码绘制像素占位，不宣称已匹配参考。`scripts/create-avatar-sprites.py` 只更新 Avatar PNG 和其 manifest 条目，读取现有颜色映射，不改商品数据。可手动执行 `python3 scripts/create-avatar-sprites.py` 重新生成。

| 商品 category | avatarSlot | 素材目录 |
|---|---|---|
| top | top | `public/assets/avatars/tops/` |
| bottom | bottom | `public/assets/avatars/bottoms/` |
| dress | dress | `public/assets/avatars/dresses/` |
| outerwear | outerwear | `public/assets/avatars/outerwear/` |
| hat | headwear | `public/assets/avatars/hats/` |
| shoes | shoes | `public/assets/avatars/shoes/` |

每个基础图层保持 **32×64 RGBA PNG，透明背景，同一画布原点**。对应动画 atlas 路径将 `/avatars/` 替换为 `/avatars/animations/`，例如 `/assets/avatars/animations/tops/store-01-01.png`。共 81 个静态层和 81 个图集；一张图集 **160×128px**，五列 × 两行，每格 32×64：

| 行 / 列 | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 第 0 行：正面、向下 | idle | step 1 | step 2 | step 3 | step 4 |
| 第 1 行：背面、向上 | idle | step 1 | step 2 | step 3 | step 4 |

图集不留格间距。所有部位的帧、身体原点必须对齐；透明轮廓不可跨格。基础人体 / 服装 / 发型拥有一致的步态。按最新批注，用户角色显示为原 64×128 的 70%（44.8×89.6），访客显示为原 32×64 的 80%（25.6×51.2），CSS `image-rendering: pixelated` 保持颗粒；相同源尺寸的新图集可以直接替换，不用修改渲染器。

默认身体/头发路径不变，新增 `base/warm.png`、`base/light.png`、`hair/auburn.png`、`hair/crop.png` 提供访客外观。渲染顺序由 `features/avatar/layers.ts` 集中定义：身体 → 下装/上衣或连衣裙 → 外套 → 鞋 → 头发 → 帽。裙装与上下装互斥；移除后回退由独立 Outfit State 决定。`PixelAvatar` 只渲染结果，不拥有购物车数据。

同类通用轮廓仍可供不同商品共享，但不同类别、颜色有明确差异。商品 variants 的 avatarSprite 继续引用静态图层路径，渲染时通过统一函数查找其 atlas；替换后同时维护静态图与图集。严禁使用商品摄影作为角色服装。素材来源均登记为 Original code-drawn Phase 06 pixel fashion study；人物尚属可替换演示美术。

模拟访客衣橱、人数与外观在 `src/data/mockVisitors.ts`；`features/presence/provider.ts` 提供服务边界。不要把示意人数当真实在线数据或从 Cart 推断。访客动作的幅度/周期在 `styles/avatar.css`，自己的方向/停止检测在 `features/avatar/useScrollWalk.ts`。组件不提供手动换装、My Look 或实时通信。

## 未来增加剩余 11 家店铺

为新店创建稳定 store ID、slug、独立素材目录、Store 记录与关联 Product 记录。路由与文字导航从目录数据生成，无需添加 11 组路由定义；为新的 `layoutType` 在后续阶段登记对应的独立店铺构图。将需要转化为入口的 Hero 记录从 `storeId: null` 改为对应有效 ID，其余氛围图仍保持 null。扩充后更新数据数量测试与文案；本阶段没有预建无效店铺或链接。

## 门店访客的定位更新

访客内容仍由 `src/data/mockVisitors.ts` 提供；`StorePresence` 逐店渲染独立组，`features/presence/usePresenceLayout.ts` 将各组高度与中央对应店铺同步。自己的角色位于贯穿页面的独立 sticky 轨道，访客则被各自店铺边界限制。更换人物/服装素材无需修改这些定位逻辑；商品详情开关与图片尺寸变化会自动更新组高。

## 紧凑小人区与行走路径

店铺访客在右栏上方偏左聚拢，128px 高的小范围内排列，所在店铺的 sticky 起点为 Header 下 64px；人数与模拟标识位于同组下方。源 atlas 不缩改，只调整 CSS 显示尺寸。窄窗口会将用户行走通道放到紧凑访客区下方，避免重叠。

用户角色的 `useScrollWalk` 根据街道开始后的整页浏览进度，在右侧可用高度内往下移动；上滚反向、停下 idle。行走包含前/后朝向逐帧与轻微身体起伏，减少动态偏好下静态。`motion.ts` 负责进度与边界计算，ResizeObserver 在窗口或内容尺寸变化时更新通道长度，不修改 Cart / Outfit 数据。
