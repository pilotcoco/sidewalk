# Sidewalk — Independent Fashion Marketplace

按 [Master Brief](docs/MASTER_BRIEF.md) 开发的 Desktop Web 原型。当前 **PHASE 01–07 均已完成，PHASE 07 本地整站验收通过**；最终结果见 [FINAL_ACCEPTANCE](docs/FINAL_ACCEPTANCE.md)，阶段历史见 [IMPLEMENTATION_PLAN](docs/IMPLEMENTATION_PLAN.md)。

## 本地运行

需要 Node.js 22.12+（本次验证使用 24.21.0）及 npm。

```sh
cd /Users/qixiaoyin/Desktop/SideWalk/Codex
npm ci
npm run dev
```

访问 <http://127.0.0.1:5173/>。若已安装依赖，可直接执行 `npm run dev`。端口被占用时先停止此前的同项目服务；脚本不会静默切换端口。

```sh
npm run check    # TypeScript + 基础测试
npm run build    # TypeScript + 生产构建，输出根目录 dist/
npm run preview  # 预览生产构建；与 dev 共用 5173，先停止 dev
```

## 当前功能

- React / TypeScript / Vite；首页 `/`、品牌页 `/stores/:slug` 与分类页 `/categories/:category`。
- 五家真实品牌：ROARINGWILD、Rarely Alike、Medium Well、CDOU、SQUARE CIRCLE。原第六个位置已按用户确认移除；品牌介绍、头像和商品图来自本地采集库。
- 共 130 条记录：其他四品牌各 30 条，CDOU 改为独立采集包指定的 10 条（A4 首位、A7 第十位）。共 92 条真实商品、38 条明确标记的补拟预览。首页其他店各 12 件、CDOU 10 件，四列、横向 16px / 纵向 24px；店内展示各自全部记录。
- Hero 使用用户原图逐栋裁切的六家插画店铺，前五栋对应统一店序，咖啡店仅作装饰，悬停显示 SQUARE CIRCLE，同样放大并向左收拢。标题位于房屋上方；悬停及键盘聚焦显示22px Georgia 斜体品牌名并轻微放大，点击跳转对应章节；滚动收拢为左侧文字导航，上滚还原。首屏小人为 43.008×86.016px（上一版的 1.2 倍），在房屋正下方侧身慢速左右行走；房屋和人物区域整体上移 28pt，下滚时保持原高度水平走向右侧，在 Hero 进度 50% 完成右栏交接。滚动进入右栏后恢复原右栏人物尺寸和持久化穿搭。
- 首页三栏 7:86:7，店内与分类页 9:1。每家背景独立覆盖自身章节及两侧栏后方，相邻店同屏各保留颜色／Pattern，不再按 active store 全屏换色，Hero 和页脚保持中性色。顶部保持黑白服务条、50px 主导航、28px 字标及三个功能图标。
- 左侧店名统一半粗无衬线（600）、全大写、单行，距页面左侧 12px，在同一窗口使用相同字号；使用现有章节留白统一适配最长名称，不改变三栏比例。固定文字按实际背后的章节保持对比度。
- Walk by category 直接链接至跨品牌分类页；Tops 68 件、Bottoms 37 件，另外提供 Dresses & sets、Outerwear、Shoes、Accessories。分类页保留原中性背景、右侧小人及行内详情。
- 商卡共用 44.8px 高、85% 白底的单行 Hover；真实选项可任意顺序选择，售罄按采集值保留。未知规格的笔记记录只提供带标记的预览，不虚构可售尺码；真实 SKU 的价格、币种和可选状态直接来自采集值。
- 每个商品的试穿心形独立记录，点击后保持红色实心，跨商品、换装、重置及刷新保留；重复点击仍换装并在小人身上显示扩散红心。图下细线 SVG 加号在有效规格后加购；未映射像素部位的配饰不冒充其他服装。
- 购物袋、收藏、数量修改、移除、刷新恢复；USD 和 CNY 分别计价，不混加，不将补拟价格当作品牌报价。按所选变体价格计费，避免将价格区间最低价用于其他变体。
- 每家唯一入口文案为 Step inside the store，保留 16px / 600 实心样式；五家结尾均仅保留居中的实心按钮。缺失真实门店资料时不虚构地址。
- 店内和分类页商品在所在行下方展开唯一全宽详情；图集可横向浏览全部缩略图，长图集不会撑宽页面。材料、护理和尺寸缺失时明确保留缺失状态。
- 五家店铺采用用户提供的主视觉原图（CDOU 已替换为粉色 Modern Wild West 海报并保持完整比例）；五家 Logo 放大两倍、风格文案右对齐。ROARINGWILD / Rarely Alike 分别使用 #6A5750 / #002132，Medium Well 白底平铺用户花纹。三家指定店铺的结尾只保留居中实心按钮。展示配置位于 `src/data/storefrontPresentation.json`，重新导入采集数据时保留。
- 页脚保留 Sidewalk 字标和第一段品牌理念，下方展示 8 个独立的彩色穿搭小人（38.4×76.8px），靠左占内容区 60%，轻微走动。用户始终留在右栏，到页脚时转头向左并保持，脚线不再低于页脚人群，上滚离开时恢复；减少动态模式下保持静态。
- 用户角色默认白 T / 短裤，滚动行走、停止 idle；头顶 reload 恢复默认衣服，购物袋及已点亮的爱心记录保留。每店独立吸顶模拟访客组随门店边界切换，分类页不展示虚假的品牌访客归属。
- Cart、Wishlist、Avatar、Try-on History 分别持久化；街道书签使用 SessionStorage。减少动态效果时关闭踏步、踱步及扩散动画，保留静态反馈和可用位置。
- CDOU 76 张裁切素材按原字节复制到 `public/assets/brands/cdou-selected/`。A4 / A7 各 12 组采集规格；另外 8 条保留演示价格及不可购买状态。旧 CDOU 条目仅兼容既有保存状态，不进入新网格；分类更正时局部迁移穿搭，不清空其他服装。
- CDOU 未找到专属 Pattern，当前白底使用临时原创浅牛仔斜纹，未复用 Medium Well 图案。替换方法见 [素材说明](docs/ASSET_GUIDE.md)。

当前仍为本地前端原型，没有支付、登录、后端或真实在线人数。像素服装是既有通用示意素材，不代表真实服装版型。采集原始数据与图片保持不变，来源见 [品牌采集说明](data/brand-capture/README.md)。

## 最终验证与窗口范围

最新取色／间距、提示渐隐、CDOU 主视觉和自然水平行走验收见 [本轮记录](verification/hero-colors-spacing-tip/README.md)。

`npm run check`：TypeScript 与 59 项测试通过；`npm run build`：通过。当前共 582 组采集规格；新增 CDOU 顺序、1:1 素材、真实规格及旧保存状态兼容检查。

本轮共 23 条批注已完成，后续调整以最终版本为准：副标题改为 INDEPENDENT LABELS. SHANGHAI PERSPECTIVE.，店名提示最终为 22px 斜体、sentence case，各自从房屋原图取色；首屏人物侧身自然行走，同侧手脚反向摆动，整身转向与位移共用时钟；右栏标题单行半粗，首次到达显示可关闭、显示 4 秒后用 0.3 秒渐隐的试穿提示。顶部爱心数与商卡点赞及收藏列表去重同步，重复试穿不累加；显式移除收藏不会脱下当前衣服。

前一批 17 条调整包括：三倍粗衬线品牌名、咖啡店悬停／收拢、首屏人物左右行走及提前交接、Medium Well 50% 花纹透明度、Medium Well／CDOU 居中结尾、CDOU 内容精简、卡片移除预览小字、加号统一标题色、SQUARE CIRCLE 文字标识及页脚缩放／脚线限制。1019 / 795px 与减少动态模式已验证，见 [本轮验收](verification/hero-store-footer-refinements/README.md)。

此前房屋 Hero 验收覆盖 1280 / 795px 的悬停、键盘焦点、入口、正反向滚动、转场中缩放窗口和减少动态模式；同时复验新店序四处交界、CDOU 首页／店内各 10 件与五个 CTA。裁切逐像素核对，保留全部 3,350,050 个非透明像素，桌面原图与 Master Brief 字节不变，见 [房屋 Hero 验收](verification/house-hero/README.md)。

此前验收覆盖四处相邻章节交界、1280 / 795 / 640px、五店 CTA、CDOU 10 件主图与 A4/A7 详情、分类、隔离生产预览加购及减少动态模式；无 console warning/error。当时 Hero 与 Master Brief 字节不变，Rarely Alike 原图复验一致；见 [章节背景与 CDOU 验收](verification/chapter-surfaces-cdou/README.md)。

此前验收历史覆盖 1280×720、695×852 及 771px 窗口（以下数量为替换 CDOU 前的基线）：五家首页各 12 件、店内各 30 条，Tops/Bottoms 跨品牌分类、17 张 Hero 图片、图集、试穿红心、刷新恢复、加购与按币种小计、页脚进入/退出及减少动态模式。窄窗口名称和价格分行，避免长商品名重叠；四列网格不变。验收见 [当前记录](verification/real-brands-and-walk/README.md)。 最新主视觉与页脚修订通过 52 项测试及构建，1280 / 795px、最终 Rarely Alike 771px 及减少动态模式均已验证，见 [最新验收](verification/campaigns-and-footer-crowd/README.md)。

构建应用包约 679kB（gzip 约 88kB），包含当前目录及旧状态兼容记录，Vite 保留超过默认 500kB 的体积建议；构建成功。小于 640px 仍保留 640px 桌面画布，没有新增移动端布局。

需要复现异常素材 / 减少动态分支时，可在构建后启动独立本机验收服务：

```sh
node scripts/qa-preview.mjs
```

顺序在同一测试标签页访问 `http://127.0.0.1:5174/?qa=normal`，或将 normal 改为 slow / missing / reduced。slow 延迟首件商品图片 6 秒，missing 返回该图 404，reduced 在服务响应中映射已构建的减少动态媒体条件。测试工具不改源码、build 文件、系统偏好或浏览器存储；这些 profile 不属于产品功能。退出后继续使用 5173 日常预览。

## 结构与后续开发

- `src/data/`：可直接编辑的品牌、商品、Hero JSON 和集中素材映射。
- `src/types/`：Store、Product、Variant、AvatarSlot 和 HeroImage 类型。
- `src/state/`：各业务域状态、持久化边界、购物车与收藏基础 API。
- `src/pages/`、`src/components/`、`src/features/`：路由页、基础组件及阶段功能。
- `src/styles/`：平台、布局、品牌、购买、Avatar 与窄窗口样式；`public/assets/`：可替换本地素材。
- `tests/`：数据、状态、存储与 Hero 交接几何测试；`verification/phase-01/`、`verification/phase-02/`、`verification/phase-03/`、`verification/phase-04/`、`verification/phase-05/`、`verification/phase-06/`、`verification/phase-07/`：浏览器验收记录和截图。

素材替换见 [ASSET_GUIDE](docs/ASSET_GUIDE.md)，参考站记录见 [REFERENCE_NOTES](docs/REFERENCE_NOTES.md)。每次独立任务先读根目录 `AGENTS.md` 和 Brief，仅完成用户指定阶段。

已有 `sidewalk-demo/` 是另一套摄像头/场景体验 Demo，含自己的 Git 仓库与未提交修改。本次保持其文件和 Git 历史不变。新应用使用根目录与 5173 端口，旧启动脚本仍指向旧 Demo 的 4174 端口。当前项目由根目录 Git 仓库管理，远端为 [pilotcoco/sidewalk](https://github.com/pilotcoco/sidewalk)。依赖、构建产物、ZIP、启动器日志和旧 Demo 的独立仓库仅保留在本地，不提交到此仓库。

商品直达链接示例：`/stores/roaringwild#roaringwild-9139186008219-detail`。分类页示例：`/categories/tops`。重新生成目录使用 `python3 scripts/import-brand-capture.py`；它只读取本地采集库。原演示目录归档于 `data/demo-catalog-before-capture.json`，不作为当前运行数据。

## Vercel 部署

从 GitHub 仓库 `pilotcoco/sidewalk` 导入项目，使用根目录、Vite 框架、`npm run build` 构建命令和 `dist` 输出目录。无需环境变量。根目录 `vercel.json` 已配置单页应用路由回退，保证品牌页和分类页直接访问及刷新可用。旧 Demo 的 Sites 配置不参与部署。
