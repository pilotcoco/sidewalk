# SIDEWALK
## Product & Design Master Brief · V1.0

**Platform:** Desktop Website

**Product Type:** Interactive Independent Fashion Marketplace

**Scope:** High-fidelity, functional front-end prototype

**Language:** Native American English

---

# PART A — MASTER BRIEF

## 1. Product Vision

Sidewalk 是一个 featuring 上海独立女装设计师品牌的线上设计师市集。

它不是传统的多品牌电商平台，而是希望将在线下街道探索独立设计师店铺的体验，转化为线上购物体验。

用户通过 scrolling 在不同设计师店铺之间漫步。每家店铺都有自己独立的审美、视觉语言、商品陈列方式和空间氛围。

同时，每个用户拥有一个属于自己的 pixel-art avatar。这个小人陪伴用户逛街，并随着用户的购物行为逐渐穿上来自不同设计师的服装。

用户不仅是在浏览商品，也是在探索自己的审美，并逐渐形成自己的个人风格。

### Core Experience

- **Discover:** 发现有独特审美和设计理念的独立设计师。
- **Walk:** 像在线下街道一样，自由探索不同店铺。
- **Dress:** 通过加购行为逐渐构建自己的穿搭。

整个体验应该首先是一个具有高审美品质的购物网站，其次才是具有游戏化交互的虚拟街道。

## 2. MVP Scope

本项目为 Desktop-only 的高保真、可交互网站 Demo。

Sidewalk 的完整企划包含 17 家上海独立设计师店铺，但本次 MVP 只需要完整实现 6 家。

需要实现：

- 全局顶部导航及服务承诺。
- Hero Section，包含 17 张独立图片组成的 collage。
- Hero 到店铺目录的 scroll-driven transition。
- 6 家具有独立视觉风格的首页店铺展示。
- 6 家独立的二级店铺页面。
- 商品 Hover、SKU 选择及快捷加购。
- 商品详情在当前页面内展开。
- Shopping Bag、Wishlist 及基础 Account 入口。
- Pixel Avatar 行走及自动换装。
- 模拟其他实时在线访客。
- 跨页面的购物车、收藏及 Avatar 状态保留。

本阶段不需要：

- Mobile 或 Tablet 适配。
- 真实支付、订单及物流系统。
- 真实用户注册登录。
- 真实库存系统。
- 后端及数据库。
- 真实多人在线同步。
- 手动换装面板、My Look 或社交分享功能。
- 剩余 11 家设计师店铺的完整页面。

所有 Demo 数据都应支持后续替换，不要将其硬编码在页面组件中。

## 3. Design References

### 3.1 Overall Scroll Experience

Reference A:

https://www.shopify.com/editions/fall2026#shop

Reference B:

https://www.shopify.com/editions/summer2025#themes

重点研究：

- 长页面中的章节式内容组织。
- 左侧导航与当前滚动章节的联动。
- Scroll-driven animation。
- Sticky sections。
- 图片随滚动发生位移、缩放、旋转及重新组合。
- 不同章节中内容呈现方式的变化。
- 复杂互动与清晰信息层级之间的平衡。

不要仅制作一个普通的长页面，然后为每个 section 添加 fade-in 动画。

Scrolling 应当真正参与内容的构图、变化和叙事。

### 3.2 Product Card Interaction

唯一商卡交互参考：

https://www.rouje.com/en-us/collections/dresses?page=1

重点研究：

- 商品卡片默认状态的克制程度。
- Hover 时购买选项如何出现。
- Available sizes 的展示。
- SKU 选择和 Quick Add 的操作流程。
- 商品图片和购买操作之间的关系。

商品卡片交互不要参考其他电商网站。SSENSE 和 Marimekko 仅可作为特定店铺的视觉与陈列参考，而不是商卡交互参考。

### 3.3 Individual Store Page

Reference:

https://roaringwild.com/

重点参考：

- 规则的商品网格。
- 点击商品后在当前页面向下展开商品详情的交互概念。
- 用户无需离开当前商品列表即可进一步了解商品。

Sidewalk 的二级店铺必须同时保留 Rouje 式的 Hover Quick Add 机制。

### 3.4 Avatar Art Direction

使用提供的像素小人参考图。

重点参考：

- Pixel-art aesthetic。
- 相对修长、接近正常人体比例。
- 清晰区分头部、上半身、下半身、鞋子及配饰。
- 低分辨率、具有像素颗粒感。
- 时装穿搭感，而非传统游戏角色感。

不要制作大头 Q 版人物，也不要使用 Emoji 代替 Avatar。

### Reference Research Requirement

开发前实际查看上述网站。如果具备浏览器操作能力，应验证其 scrolling、hover 和商品展开行为，而不是仅参考静态截图。

如果某个参考网站无法访问或其交互已发生变化，应明确记录，并以本 Brief 中定义的目标行为为准。

## 4. Overall Design Direction

### Design Keywords

Minimalist / Editorial / Interactive / Independent / Fashion-forward / Playful but sophisticated

### Design Principles

**4.1 Content first**

设计师、商品及设计理念始终是页面的主体。

Avatar 和动画是体验的增强，而不应该抢夺商品的注意力。

**4.2 Minimal platform, expressive stores**

平台级 UI 必须简洁、克制、统一。

但每家设计师店铺可以拥有完全不同的视觉语言，包括大胆的色彩、花卉图案、不规则排版及个性化陈列。

Minimalism 是平台的设计原则，不是限制所有设计师的审美风格。

**4.3 Editorial rather than promotional**

整体体验更接近时尚杂志、独立品牌展览及概念店，而非传统大型电商平台。

避免：

- 大量促销标签。
- 高频出现的折扣信息。
- 厚重的卡片边框。
- 大面积圆角容器。
- 胶囊式导航。
- 没有实际意义的渐变和阴影。
- 所有店铺使用同一种商品网格，只更换背景色。
- 通用 AI 生成网站的模板感。

**4.4 Motion with purpose**

动画应当表达内容之间的关系，强化空间感及浏览节奏。

不要为了增加动画而增加动画。

所有商品的阅读、Hover、SKU 选择及加购操作，都必须在动画环境中保持稳定和清晰。

## 5. Information Architecture

网站包含两个核心页面层级。

### Level 1 — The Street

首页是一条连续的设计师街道。

页面结构：

    Global Header
    Hero Section
    Hero-to-Street Transition
    The Street
      Storefront 01
      Storefront 02
      Storefront 03
      Storefront 04
      Storefront 05
      Storefront 06

进入 The Street 之后，页面采用固定的三栏布局。

| Region | Width |
|---|---:|
| Designer Navigation | 10% |
| Storefront Content | 80% |
| Avatar Area | 10% |

比例为 **1:8:1**。

### Level 2 — Inside the Store

用户点击 Explore the store 进入单独的设计师店铺页面。

进入店铺后，不再保留左侧设计师导航，使用户更沉浸于当前品牌的世界。

| Region | Width |
|---|---:|
| Store Content | 90% |
| Avatar Area | 10% |

比例为 **9:1**。

提供 Back to the street 按钮，返回首页离开时的位置。

全局 Header、购物车、收藏状态及自己的 Avatar 在两个层级中保持一致。

## 6. Global Header

### Announcement Bar

顶部设置简洁的服务承诺条：

**Free 30-day returns · Free shipping on your first order**

使用较小字号，不要抢夺主页面的视觉注意力。

### Main Navigation

包含：

- Sidewalk wordmark。
- Wishlist。
- Account。
- Bag，展示当前商品数量。

Header 在滚动过程中保持可访问。

点击 Sidewalk Logo 返回首页 Hero。

Shopping Bag 和 Wishlist 可以采用轻量的 drawer 或 overlay，而不是开发复杂的独立购物流程。

Account 在 MVP 中只需要一个可交互的基础界面，不需要真实登录注册。

## 7. Homepage Hero

### Hero Copy

Brand name:

**Sidewalk**

Headline:

**Go where your taste takes you.**

Supporting copy:

Discover 17 independent fashion labels from Shanghai.

CTA:

Take a walk

### Visual Direction

Hero 应具有强烈的第一视觉印象，呈现出独立时尚杂志封面的感觉。

使用 17 张独立的店铺、商品、Lookbook 或设计师视觉图片构成自由排列的 collage。

图片可以具有：

- 不同尺寸。
- 不同旋转角度。
- 有控制的重叠。
- 不规则但有整体平衡的排列。
- 丰富且有对比的颜色。

Hero headline 应保持大胆、清晰、易读，不被图片遮挡。

不要制作传统的电商 Banner 或普通的左右分栏 Hero。

### Hero Scroll Transition

Hero 到 The Street 的过渡是整个网站的核心视觉交互之一。

**Stage 1: Initial collage**

用户进入首页，看到完整的 Hero 文案及 17 张自由排列的视觉素材。

**Stage 2: Scroll-driven transformation**

随着用户向下滚动：

- 图片发生不同程度的旋转、缩放和位移。
- 原本分散的 collage 逐渐向左侧收拢。
- Hero 文案逐渐退场。
- 第一家店铺开始进入视野。

**Stage 3: Navigation formation**

Collage 最终在左侧形成简洁的设计师文字导航。

第一家店铺完整进入视野，右侧 Avatar 区域出现，用户正式进入 The Street。

MVP 中，17 张 Hero 图片最终只对应 6 个可访问的店铺导航入口。剩余 11 张图片可以在转场中自然收拢、淡出或退场，不生成无效导航。

### Animation Requirements

- 动画进度与 scroll progress 直接绑定。
- 向上滚动时，动画可以自然反向还原。
- 不应是一段不可控制的固定时长播放动画。
- 不强制 scroll snapping。
- 不劫持正常页面滚动。
- Take a walk CTA 可以平滑引导用户进入第一家店铺。

## 8. The Street — Main Browsing Experience

### 8.1 Left Designer Navigation

左侧宽度占整个浏览区域的 10%。

仅展示 6 家设计师品牌名称。

要求：

- 纯文字导航。
- 当前店铺名称通过字重、颜色或透明度变化高亮。
- 不使用胶囊、高亮背景块或卡片式导航。
- 不添加不必要的装饰。
- 在逛街过程中始终保持可见。
- 随当前滚动章节自动更新 active state。
- 点击任意品牌名称，平滑滚动至对应店铺。

品牌名称较长时允许自然换行，但不能挤占中央内容区域。

### 8.2 Storefront Content

中央内容占 80% 宽度，是整个网站最主要的视觉区域。

六家店铺连续排列在同一个长页面中。

店铺之间通过背景色、内容构图及视觉节奏的变化形成自然的空间转换。

不能使用强制翻页或必须等待动画播放完成的方式阻碍滚动。

### 8.3 Right Avatar Area

右侧占 10% 宽度。

保持轻量、开放，不使用明显的模块边框、卡片容器或游戏控制面板。

包含：

- 用户自己的 Avatar。
- 若干当前店铺的其他在线访客 Avatar。
- 当前店铺在线人数。

详细规则见第 13 节。

## 9. Storefront Content Structure

每家首页店铺必须包含以下内容：

### A. Designer Identity

- Brand name。
- 简短的英文品牌或设计师介绍，约 2–3 行。
- 品牌的设计理念或独特审美观点。

介绍应有设计师个人视角和人情味，避免使用空泛的营销语言。

### B. Physical Store

- 线下店铺照片。
- 店铺所在区域及详细地址。
- 简洁的位置展示。

示例格式：

Visit our Shanghai studio

Jing'an, Shanghai

Demo 阶段使用明确标记的虚拟店铺信息和占位地址，后续替换为真实内容。

不需要实现地图、导航或线下预约功能。

### C. Featured Products

每家首页店铺展示 5–8 件核心商品。

不同品牌可以使用不同的商品图片比例、排列方式、视觉密度和滚动动画。

所有商品仍然必须具备统一、可靠的购买交互。

### D. Store Entry

按钮文案：

**Explore the store**

点击后进入该品牌的独立二级店铺页面。

CTA 可以根据品牌视觉风格调整样式，但应始终清晰可识别。

## 10. Six Storefront Art Directions

先实现以下六种视觉与交互方向。

它们是六家独立店铺，而不是同一个组件更换六种背景色。

品牌名暂时使用原创的虚拟名称，不冒用实际品牌身份。

### Store 01 — Avant-garde

**Mood:** Architectural, monochrome, experimental, sharp.

**Visual reference:** SSENSE 的克制商品陈列及先锋时装氛围。

**Color direction:**

- Black: #171717
- Silver: #A4A5A8
- Off-white: #E7E7E7

**Layout:**

- 正方形商品图片。
- 整齐的低密度网格。
- 商品之间保留大量留白。
- 商品名和价格采用较小字号。
- 设计师介绍保持极简。

**Scroll behavior:**

商品随着滚动有节奏地逐组进入画面。

动画克制，不破坏整齐、冷静的构图。

### Store 02 — Playful Patterns

**Mood:** Expressive, colorful, optimistic, graphic.

**Visual reference:** Marimekko 的花型和大胆的色彩语言。

**Color direction:**

- Red: #D83E35
- Pink: #EBACCC
- Blue: #284CB3

**Layout:**

- 使用大面积彩色 floral pattern。
- 在图案背景上陈列白底商品图。
- 商品以有秩序的错落布局呈现。
- 在复杂背景上确保文字及操作按钮清晰可见。

**Scroll behavior:**

背景 pattern 与前景商品以不同速度滚动，产生轻微视差。

### Store 03 — Contemporary Oriental

**Mood:** Contemporary Chinese aesthetics, poetic, flowing, understated.

**Color direction:**

- Rice paper: #DED8C7
- Vermilion: #923D31
- Ink green: #454A3E

**Layout:**

- 不对称排版。
- 结合留白、当代东方服饰及面料细节。
- 使用横向商品 carousel。
- 避免将中国风简化为刻板的传统装饰元素。

**Scroll behavior:**

纵向 scrolling 驱动部分商品横向展开，营造画卷般的浏览体验。

横向部分应提供清晰的浏览进度或操作入口，不应困住用户。

### Store 04 — Quiet Gallery

**Mood:** Calm, tactile, refined, gallery-like.

**Color direction:**

- Warm ivory: #EAE5D9
- Stone: #B0AA98
- Sand: #D3C5B8

**Layout:**

- 大幅品牌摄影。
- 大面积留白。
- 少量精选商品与编辑式内容交错出现。
- 像在独立艺术展览中观看服装作品。

**Scroll behavior:**

品牌主视觉或设计师介绍短暂 sticky，商品从另一侧自然滚动经过。

### Store 05 — Experimental Collage

**Mood:** Bold, youthful, unconventional, graphic.

**Color direction:**

- Cobalt blue: #3449C5
- Acid green: #D4E752
- Off-white: #F1EEE7

**Layout:**

- 不规则大小的商品图片。
- 错位、拼贴、局部重叠。
- 大胆的 typography。
- 富有视觉张力但保持阅读秩序。

**Scroll behavior:**

不同商品图片随滚动从不同位置进入画面，逐渐构成完整 collage。

交互完成后，商品卡片应处于稳定、可操作的位置。

### Store 06 — Romantic Atelier

**Mood:** Intimate, soft, personal, handcrafted.

**Color direction:**

- Dusty pink: #E7CED0
- Sage: #A9B5A0
- Cream: #F2E9DE

**Layout:**

- 类似设计师私人工作室的氛围。
- 生活化摄影。
- 布料、设计手稿及服装细节。
- 商品与简短的设计师手记交错排列。

**Scroll behavior:**

随着 scrolling，图片和文字如同一本逐渐展开的 editorial lookbook。

可以使用轻微的遮罩揭示、图片叠加及节奏变化。

### Shared Requirements

六家店铺必须：

- 拥有独立的视觉识别度。
- 具有明显不同的内容构图。
- 保持清晰的商品信息。
- 支持统一的 SKU、加购及收藏功能。
- 使用自然、连续的店铺转场。
- 在视觉效果和功能发生冲突时，优先保证商品操作体验。

以上色彩属于初始 art direction，不是不可调整的最终设计规范。

## 11. Product Card Interaction

首页和二级店铺共用同一套底层商品交互组件。

### Default State

展示：

- Product image。
- Product name。
- Price in USD。
- Wishlist action（保持轻量）。

不要默认暴露大量 SKU 按钮或复杂购买控件。

### Hover State

严格参考 Rouje 的商品卡片交互。

当鼠标 Hover 商品时：

- 展现可购买的尺码。
- 展现必要的颜色或其他 SKU 选项。
- 提供快捷加购入口。
- Sold-out options 显示为不可选状态。
- 鼠标从图片移动至购买选项时，Hover 状态不得意外消失。

Hover 内容不能导致周围商品网格发生不必要的 layout shift。

### Add to Bag

用户选择有效的 SKU 后可以 Add to Bag。

成功加购后：

1. 更新全局购物车数量。
2. 提供轻量的成功反馈，例如 Added to bag。
3. 更新用户 Avatar 对应部位的服装。
4. 保持当前页面及滚动位置。
5. 不强制打开购物车，不打断浏览。

如果商品需要选择尺码或颜色，在用户完成有效选择前不得直接加入任意 SKU。

### Product Click

首页点击商品图片或商品名称：

- 进入对应的设计师二级店铺页面。
- 自动定位并展开该商品详情。

二级店铺点击商品图片或名称：

- 在当前商品列表中展开商品详情。
- 不跳转独立 PDP。

点击收藏、SKU 或加购按钮时，不得同时触发商品详情跳转。

## 12. Individual Store Page

二级店铺代表用户从街道走进一家独立设计师店铺。

### Layout

采用 9:1 两栏布局。

- 左侧 90% 为品牌店铺内容。
- 右侧 10% 为 Avatar 区域。
- 不保留首页左侧的设计师目录。

### Header

保留全局 Sidewalk Header。

提供明确的返回按钮：

**← Back to the street**

返回时：

- 恢复首页之前的 scroll position。
- 恢复之前的 active designer。
- 保留购物车、Wishlist 及 Avatar 穿搭状态。

### Store Identity

展示：

- Brand name。
- Designer introduction。
- Brand imagery。
- Physical store information。

允许保留品牌自己的颜色、字体及审美表达，但页面交互应比首页更克制。

### Product Grid

使用规则、清晰的商品网格。

Demo 阶段每家店铺可提供约 8–12 件商品，包括首页的精选商品。

使用统一的商品尺寸和列结构。

避免将首页中复杂的 collage、sticky animation 和横向滚动全部重复到二级页。

### Inline Expandable Product Detail

参考 ROARINGWILD 的页面内浏览理念。

点击商品卡片后：

- 商品所在行的下方展开一个横跨整个商品网格宽度的详情区域。
- 下一行商品被自然向下推移。
- 展开的详情与商品列表保持在同一个页面中。
- 不使用独立 PDP，不使用全屏 Modal。
- 同一时间只展开一个商品详情。

详情区域包含：

- 多张商品图片。
- Product name。
- Price。
- Available colors。
- Available sizes。
- Product description。
- Materials & care。
- Size guide。
- Add to bag。
- Close action。

点击另一商品时，关闭旧详情并打开新详情。

展开区域的位置需要与对应商品行绑定，不应覆盖周围商品。

所有商品卡片仍然保留 Rouje 式 Hover SKU 及 Quick Add 交互。

## 13. Pixel Avatar System

Avatar 是 Sidewalk 的核心体验增强机制之一，但不是网站的主要视觉内容。

### 13.1 Avatar Appearance

参考提供的像素人物图片。

用户默认 Avatar：

- White T-shirt。
- Shorts。
- 基础鞋子。
- 默认不戴帽子。

人物具有清晰的：

- Hair / Head。
- Upper body。
- Lower body。
- Outerwear。
- Headwear。
- Shoes。

保持修长的时装人物比例。

不要制作夸张的大头人物，也不要使用写实 3D 角色。

### 13.2 Scroll-linked Movement

用户自己的 Avatar 与滚动方向联动。

- 向下滚动：Avatar 向下行走。
- 向上滚动：Avatar 向上行走。
- 停止滚动：Avatar 恢复 idle 状态。

Avatar 不跟随鼠标的 XY 坐标。

鼠标在商品之间移动时，Avatar 不应该左右追随。

Avatar 必须始终留在右侧 10% 区域内。可以结合有限的纵向位移、步行动画以及场景相对移动，表达用户在街道上行走的感觉。

不得进入中央商品区域。

当用户通过左侧导航跳转至另一家店铺时，Avatar 应自然更新至对应店铺的访客环境。

### 13.3 Other Visitors

其他 Avatar 在产品概念中代表当前店铺实时在线的其他用户，而不是历史到访用户。

右侧区域显示在线人数，例如：

**24 here now**

不需要同时渲染全部 24 个 Avatar，只展示少量有代表性的访客即可。

其他访客：

- 穿着不同风格的服装。
- 在右侧区域错落分布。
- 具有轻微的随机行走或 idle animation。
- 不遮挡用户自己的 Avatar。
- 随当前店铺发生变化。

MVP 中使用模拟访客数据，不实现真实实时通信。

模拟数据应与未来真实 presence service 解耦。Demo 状态需有可识别的模拟数据标记，不能将其当作真实在线用户数据对外展示。

### 13.4 Add-to-Bag Outfit Interaction

每次用户成功加购一件商品，这件商品对应的像素服装自动出现在用户自己的 Avatar 身上。

采用分部位的服装系统。

| Product category | Avatar behavior |
|---|---|
| Top | 替换当前上衣 |
| Bottom | 替换当前裤子或半裙 |
| Dress | 覆盖当前上衣及下装 |
| Outerwear | 叠穿在当前服装外 |
| Hat | 添加或替换帽子 |
| Shoes | 替换当前鞋子 |

当用户加购多件同类别商品时，Avatar 穿上最近一次加购的商品。

补充规则：

- 连衣裙与上下装是互斥的基础穿搭状态。
- 穿着连衣裙时加购上衣或下装，则退出连衣裙状态，并恢复未替换部位的上一件独立服装。
- 外套、帽子及鞋子可独立保留。
- 不改变已经存在于购物车中的其他商品。

### 13.5 Outfit Persistence

Avatar 穿搭状态独立于购物车状态管理。

例如：

用户在 Store 01 加购一件上衣，在 Store 03 加购一条裤子，在 Store 06 加购一顶帽子。

Avatar 最终同时穿着来自三家设计师店铺的商品。

穿搭需要在以下场景中保留：

- 在首页不同店铺之间滚动。
- 进入二级店铺。
- 返回首页。
- 页面刷新。

MVP 中，移除购物车商品时可以让对应穿搭部位恢复为最近一件仍在购物车中的同类商品；如果没有，则恢复基础服装。

不需要实现独立换装界面。

### 13.6 Avatar Assets

商品图片不能直接作为 Avatar 身上的衣服使用。

每件可穿戴商品应拥有独立的像素服装素材，通过 product ID 或 SKU ID 与商品数据进行关联。

Demo 阶段可以使用少量具有不同颜色和轮廓的通用服装 sprite，但要确保不同品类、不同颜色的加购能产生肉眼可见的差异。

正式阶段再替换成与真实商品对应的服装 sprite。

---

# PART B — TECHNICAL, DATA & ASSET SPECIFICATION

## 14. Recommended Technical Architecture

如果是从空项目开始，建议采用：

- React。
- TypeScript。
- Vite。
- React Router。
- GSAP + ScrollTrigger，用于复杂的 scroll-driven animation。
- CSS Grid / Flexbox。
- CSS Modules 或结构清晰的模块化 CSS。
- React Context 或轻量状态管理方案。
- LocalStorage，用于 Demo 状态持久化。

Avatar 优先使用分层 PNG Sprite 或轻量 Canvas / CSS animation。

不需要引入 Three.js、复杂游戏引擎或物理引擎。

如果现有代码库已经有合理的技术架构，优先复用，不要无必要地重建项目。

所有核心 UI 功能必须在纯前端环境中运行。

## 15. Suggested Repository Structure

建立可维护、可替换素材的目录结构。

建议：

    sidewalk/
      README.md

      docs/
        MASTER_BRIEF.md
        IMPLEMENTATION_PLAN.md
        ASSET_GUIDE.md
        REFERENCE_NOTES.md

      public/
        assets/
          hero/
            hero-01.webp
            hero-02.webp
            ...
            hero-17.webp

          stores/
            store-01/
              storefront.webp
              lookbook/
              products/
                product-001/
                product-002/
              textures/
              physical-store/

            store-02/
            store-03/
            store-04/
            store-05/
            store-06/

          avatars/
            reference/
            base/
            hair/
            tops/
            bottoms/
            dresses/
            outerwear/
            hats/
            shoes/
            animations/

      src/
        components/
          layout/
          navigation/
          product/
          commerce/
          avatar/

        features/
          hero/
          storefronts/
          store-detail/
          presence/

        pages/
          HomePage.tsx
          StorePage.tsx

        data/
          stores/
          products/
          hero.ts
          mockVisitors.ts

        state/
          cart/
          wishlist/
          avatar/
          browsing/

        animations/
        styles/
        types/
        utils/

目录名称可以根据实际框架调整，但必须保证数据、视觉素材、组件及交互逻辑相互分离。

## 16. Asset Management Requirements

未来我会提供真实的设计师品牌图片、商品图片、线下店铺照片及地址等素材。

因此，本阶段必须确保素材易于替换。

### Requirements

- 所有图片保存于明确的本地 assets 目录中。
- 不将图片 URL 分散硬编码在多个组件中。
- 所有图片通过统一的 store data 或 product data 引用。
- 使用稳定的 store ID 和 product ID。
- 更换品牌名称时，不需要重命名所有文件。
- 替换商品图时，不需要修改组件逻辑。
- 不使用随机图片接口作为正式运行时依赖。
- 不在多个组件中重复保存同一张素材。
- 所有 placeholder assets 都记录其来源或生成方式。
- 使用有合法使用权限的图片作为 Demo 素材。

在 ASSET_GUIDE.md 中明确记录：

1. 每家店铺的素材目录。
2. 每张图片的用途。
3. 推荐图片比例和分辨率。
4. Hero 图片与店铺的映射关系。
5. 如何替换商品图片。
6. 如何增加商品。
7. 如何调整店铺背景和 pattern。
8. 如何替换像素服装 sprite。
9. 如何在未来增加剩余 11 家店铺。

## 17. Store Data Model

每家店铺至少包含：

- id
- slug
- name
- designerName
- shortDescription
- fullDescription
- artDirection
- theme
- layoutType
- animationType
- heroImage
- lookbookImages
- backgroundColor
- backgroundPattern
- foregroundColor
- physicalStoreImage
- physicalStoreAddress
- district
- featuredProductIds
- productIds

将品牌视觉配置与商品数据分开管理。

不同店铺可以拥有独立的布局组件，不必强行使用同一个通用 Storefront 模板。

但商品交互、购物车及 Avatar 系统必须共用底层逻辑。

## 18. Product Data Model

每个商品至少包含：

- id
- storeId
- name
- description
- category
- price
- currency
- images
- material
- careInstructions
- sizeGuide
- variants
- avatarSlot

每个 variant 至少包含：

- skuId
- color
- size
- available
- avatarSprite

颜色及款式变化需要能够对应不同的 Avatar sprite。

不同尺码可以共用同一 sprite。

示例：

    Product ID: store-01-product-003
    Category: outerwear
    Price: 180
    Currency: USD
    Image:
      /assets/stores/store-01/products/product-003/main.webp

    Variant:
      SKU: store-01-product-003-black-s
      Color: Black
      Size: S
      Available: true
      Avatar sprite:
        /assets/avatars/outerwear/jacket-003-black.png

每件可穿戴商品都应有对应的 avatarSlot 和 sprite mapping。

即使 Avatar 系统在后期开发，也必须从第一阶段就建立这些字段。

## 19. Shared State Management

独立管理以下状态：

### Cart State

- 已加购商品及 SKU。
- Quantity。
- 商品价格。
- Total。
- Add / Remove / Update quantity。

### Wishlist State

- 收藏的 product IDs。
- Add / Remove。

### Avatar Outfit State

- 当前服装及各个身体部位。
- 当前穿戴的 product / SKU IDs。
- 基础默认服装。
- 加购顺序记录。

### Browsing State

- 当前 active store。
- 当前页面类型。
- 首页 scroll position。
- 当前展开的 product ID。

### Presence State

- 当前店铺的模拟在线人数。
- 当前店铺的模拟访客。
- 访客 Avatar outfits。

购物车、Wishlist 及 Avatar Outfit 应支持 LocalStorage 持久化。

不要将 Avatar 穿搭直接等同于购物车中的所有商品。

## 20. Desktop & Performance Requirements

本阶段只需要 Desktop。

主要设计基准：

1440 × 900

同时确保常见桌面尺寸下具有良好的自适应表现，例如 1280px 至 1920px 宽度。

不需要开发移动端专属布局。

性能要求：

- 优先使用 transform 和 opacity 实现动画。
- 图片按需加载。
- Hero 关键素材提前加载。
- 不在每次 scroll event 中触发整个页面重新渲染。
- 正确清理 animation timeline 和 scroll listeners。
- 不重复初始化滚动动画。
- 复杂动画完成后保持商品交互可用。
- 支持 prefers-reduced-motion。
- 保证基本键盘操作、可读文字对比度及明确的 focus state。

---

# PART C — DEVELOPMENT ROADMAP

## General Instructions for Codex

不要一次性执行全部开发任务。

按照以下阶段逐步实现。

每个阶段开始前：

1. 阅读 MASTER_BRIEF.md。
2. 检查现有项目和已经实现的功能。
3. 明确当前阶段的 scope。
4. 不提前实现后续阶段的大量功能。

每个阶段完成后：

1. 确认项目能够运行和构建。
2. 在浏览器中验证主要交互。
3. 修复明显错误及 console errors。
4. 更新 IMPLEMENTATION_PLAN.md。
5. 列出修改的主要文件。
6. 说明尚未完成、需要确认或存在限制的部分。
7. 提供本地预览方式。
8. 如果使用 Git，保留一个清晰、独立的阶段性 commit。

不要在实现新功能时随意重写已经验收的视觉和交互。

---

## PHASE 01 — Foundation & Data Architecture

### Objective

建立 Sidewalk 的完整项目骨架、全局架构和数据结构。

### Tasks

- 初始化 React / TypeScript 项目。
- 建立 Home Page 和 Store Page 路由。
- 实现全局 Announcement Bar 及 Header。
- 实现首页 1:8:1 布局。
- 实现二级页 9:1 布局。
- 创建 6 家虚拟设计师品牌的数据。
- 创建每家品牌的 Demo 商品数据。
- 建立 17 张 Hero 图片的配置及素材目录。
- 建立商品、SKU 与 Avatar Sprite 的数据关联。
- 建立 Cart、Wishlist、Avatar、Browsing 的基础状态管理。
- 创建 ASSET_GUIDE.md。

本阶段使用简单的 placeholder layout，不需要实现复杂视觉及动画。

### Acceptance Criteria

- 项目正常启动。
- 两种页面布局比例正确。
- 左侧 6 个设计师名称可以跳转对应首页 section。
- 当前滚动店铺的 active state 正确。
- 进入二级页后左侧目录消失。
- Back to the street 可恢复首页位置。
- 所有 Demo 数据和素材路径集中管理。
- 更换一张商品图片无需修改组件逻辑。

---

## PHASE 02 — Hero & Navigation Transition

### Objective

完成 Sidewalk 的标志性首屏体验及 Hero-to-Street 转场。

### Tasks

- 实现 Hero headline 和 supporting copy。
- 使用 17 张独立图片构建 editorial collage。
- 实现各图片的独立位置、角度和缩放配置。
- 实现与 scroll progress 绑定的图片旋转、缩放和收拢。
- 实现 Hero 文案退场。
- 将 collage 自然转化为左侧 6 个文字导航入口。
- 实现第一家店铺的入场。
- 实现 Take a walk CTA。
- 实现向上滚动时的逆向动画。

### Acceptance Criteria

- Hero 具有独立设计感，而非通用电商 Banner。
- 图片在滚动过程中确实发生构图变化。
- Hero 与文字导航之间具有清晰的视觉关联。
- 无强制滚动锁定。
- 不出现 11 个无效店铺入口。
- 动画正向和反向都能正常运行。
- Hero 完成后自然进入首页三栏结构。

---

## PHASE 03 — Six Storefronts & Scroll Choreography

### Objective

完整实现六家具有不同审美和陈列方式的设计师店铺。

### Tasks

按顺序开发：

1. Avant-garde。
2. Playful Patterns。
3. Contemporary Oriental。
4. Quiet Gallery。
5. Experimental Collage。
6. Romantic Atelier。

每家完成独立的：

- 配色。
- Typography。
- Content composition。
- Designer introduction。
- Physical store information。
- Featured products。
- Scroll behavior。
- Explore the store CTA。

先完成前三家，确认整体视觉品质后，再继续后三家。

### Acceptance Criteria

- 六家店铺具有肉眼可辨的独立风格。
- 不只是同一个商品网格更换背景颜色。
- 每家展示 5–8 件核心商品。
- 每家包含设计师介绍及线下店铺信息。
- 不同店铺具有不同的滚动表现。
- 页面保持连续滚动。
- 左侧导航正确追踪当前店铺。
- 商品、文字及 CTA 始终清晰可读。

---

## PHASE 04 — Product Cards & Commerce Interactions

### Objective

完成统一的商品购买交互系统。

### Tasks

- 研究 Rouje 商卡实际交互。
- 建立可复用 ProductCard 组件。
- 实现 Hover 状态。
- 实现 available sizes 及 colors。
- 实现 sold-out variants。
- 实现 SKU selection。
- 实现 Quick Add。
- 实现 Wishlist。
- 实现 Shopping Bag drawer。
- 实现加购成功反馈。
- 实现购物车数量、移除及金额计算。
- 建立加购触发 Avatar Outfit 更新的事件接口。

本阶段可以暂时不渲染真实 Avatar 服装变化，但必须使 Outfit State 正确更新。

### Acceptance Criteria

- 六种不同商品陈列共用同一套购买逻辑。
- Hover 购买选项清晰且稳定。
- 无效 SKU 不可加购。
- 有效 SKU 可成功加入购物车。
- 收藏与购物车状态正确持久化。
- 加购不会强制跳转或打断滚动。
- Outfit State 与加购行为正确关联。

---

## PHASE 05 — Individual Store Pages

### Objective

完成六家设计师的沉浸式二级店铺及 Inline Product Detail。

### Tasks

- 建立六家店铺的独立路由。
- 保留品牌视觉语言。
- 使用规则商品网格。
- 每家提供约 8–12 件商品。
- 移除首页左侧设计师导航。
- 保留右侧 10% Avatar 区域。
- 实现点击商品后在所在行下方展开详情。
- 实现商品详情关闭及切换。
- 保留 Hover Quick Add。
- 实现首页商品点击后的定位和自动展开。
- 完善 Back to the street 的滚动位置恢复。

### Acceptance Criteria

- 六家二级店铺均可正常访问。
- 二级页为 9:1 布局。
- 商品详情在当前网格内部展开。
- 不跳转至独立 PDP。
- 同一时间只展开一个详情。
- 首页点击商品能正确进入及定位。
- 返回街道后恢复之前的位置。
- Cart、Wishlist 和 Outfit State 不丢失。

---

## PHASE 06 — Pixel Avatar & Mock Live Presence

### Objective

完成 Sidewalk 的像素小人和加购换装系统。

### Tasks

- 根据参考图创建基础 Avatar。
- 制作默认白 T、短裤及基础鞋子。
- 建立分层像素服装渲染系统。
- 实现向上、向下和 idle animation。
- 实现 Avatar 与 scrolling 的联动。
- 实现上衣、下装、裙装、外套、帽子及鞋子的换装逻辑。
- 实现 Add-to-Bag 自动换装。
- 实现跨店铺和跨页面的穿搭继承。
- 实现其他模拟访客及穿搭。
- 实现每家店铺不同的模拟在线人数。
- 实现访客随 active store 更新。

### Acceptance Criteria

- Avatar 美术风格符合像素人物参考。
- 用户默认穿白 T 和短裤。
- Avatar 不跟随鼠标左右移动。
- 上下滚动时行走方向正确。
- 停止滚动时恢复 idle。
- 加购不同商品后可看到明显的换装变化。
- 同类商品正确替换。
- 跨品类商品正确组合。
- 进入其他店铺后穿搭不重置。
- 二级店铺保留 Avatar。
- 右侧区域严格控制在 10% 宽度内。
- 模拟访客不会干扰主要商品操作。

---

## PHASE 07 — Visual Polish, Integration & QA

### Objective

将所有功能整合为具有高完成度的 Desktop Demo。

### Tasks

- 统一平台层的 Typography。
- 调整 Hero 与店铺之间的转场节奏。
- 检查六家店铺的视觉差异。
- 优化商品 Hover 与滚动动画之间的冲突。
- 优化 Avatar 行走及换装表现。
- 检查不同桌面屏幕宽度。
- 检查图片加载和动画性能。
- 检查页面跳转及返回位置。
- 检查 LocalStorage 状态恢复。
- 检查所有可点击元素。
- 测试真实素材替换流程。
- 清理废弃代码及无效素材。
- 完善 README 和 ASSET_GUIDE。

### Final Acceptance Criteria

用户能够完整完成以下体验：

1. 进入 Sidewalk。
2. 看到包含 17 张视觉素材的 Hero collage。
3. 向下滚动，看到 collage 收拢成左侧导航。
4. 开始探索六家不同风格的设计师店铺。
5. 看到右侧自己的 Avatar 和其他模拟在线访客。
6. Hover 任意商品，选择有效 SKU 并加购。
7. 看到自己的 Avatar 自动穿上对应服装。
8. 继续进入其他店铺，并逐渐形成跨品牌穿搭。
9. 点击 Explore the store，进入沉浸式二级店铺。
10. 点击商品，在当前页面内展开商品详情。
11. 返回街道，继续之前的浏览位置。
12. 打开 Shopping Bag，查看所有已加购商品。

整个体验必须流畅、完整、具有鲜明的设计辨识度，并且能够方便地替换为真实设计师品牌和商品素材。

---

# Final Creative Direction

Sidewalk should feel like a street of independent fashion stores, not a marketplace template.

The street is the interface.

The designers give it character.

The avatar makes the journey personal.

**Go where your taste takes you.**