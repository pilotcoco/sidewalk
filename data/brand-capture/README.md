# 五品牌商品采集结果

采集日期：2026-12-02（America/Los_Angeles）。原始读取时间以各记录中的 UTC 时间为准。

打开 [preview.html](preview.html) 可离线浏览品牌、商品图、价格和 SKU。图片均已下载到项目，不依赖小红书临时图片链接。

| 品牌 | 记录数 | 信息来源 |
| --- | ---: | --- |
| Rarely Alike | 30 | 指定 SS26 官网集合；原站 USD 价格和完整 SKU |
| SQUARE CIRCLE | 30 | 指定 New In 官网集合；原站 USD 价格和完整 SKU |
| ROARINGWILD | 30 | 指定 Women 官网集合；原站 USD 价格和完整 SKU |
| Medium Well | 30 | 小红书品牌商品笔记；无网页商品链接，按要求拟名拟价 |
| CDOU | 30 | 1 件真实链接商品；29 条商品笔记按要求拟名拟价 |

合计 150 条，包含 **91 件真实商品数据和 59 条编辑补拟商品记录**。对小红书无商品链接的内容，不能确认是否对应独立可售货号，因此标为 `editorial_product_concept`，不宣称为 59 个已验证商品。多个笔记可能展示同款、不同款式或整套造型。

## 文件

- `catalog.json`：包含 5 个品牌及 150 条商品记录的总数据。
- `brands.json`：品牌名、原文简介、本地头像及来源。
- `products.json`：商品数据、全部本地图库、价格来源、SKU / 规格。
- `assets.json`：每张图片的原链接、本地路径、大小、尺寸、SHA-256。
- `validation.json`：数量、唯一性、图片解码和引用校验结果。
- `editorial-overrides.json`：59 条补拟英文名称与虚构 CNY 价格，全部显式标记为生成内容。
- `*-contact-sheet.jpg`：每品牌 30 件商品的缩略图总览，按数据顺序编号。
- `raw/`：公开官网商品 JSON、品牌介绍和从小红书页面读取的笔记 / 商品字段。
- `websites*.json`、`notes*.json`：分阶段采集及下载记录。
- `../../public/assets/brands/<brand-id>/`：本地品牌头像及商品图片。

## 字段约定

- 官网价格按浏览器显示的 USD 市场保存，未换算汇率。不同来源币种不能直接相加。
- 生成价格为 **CNY 虚构演示值**，不是原价、市场估价或商家报价；`priceOrigin`、`titleOrigin` 为 `generated`，且 `isGenerated: true`。
- 商品笔记原始标题保留在 `sourceTitle`，原文保留在 `sourceDescription`，补拟值不会覆盖原文。
- 没有可取得的真实 SKU 时，`sku: null`。不补造 SKU 编号、库存、尺码组合。两条笔记明确提到的裤长保留在 `options` 中，来源为 `source_description`。
- 官网 `sku` 原样保留 Shopify variants（含 ID、SKU 编码、选项、价格、可售状态等）；空 SKU 编码仍为空。
- CDOU 真实商品页 `sku` 为逐项选择后记录的 12 组真实可选规格；网页没有显示 SKU 编码 / variant ID，故这些值为 `null`，库存数量也为 `null`。`selectable` 只表示页面可选，不表示已核实库存数量。
- `images[].localPath` 是网站公共资源路径；对应磁盘位置为项目 `public` 目录下的同名文件。
- 小红书的笔记图全部保存；一条视频笔记使用原笔记封面。链接商品另存其商品页的 5 张主图。

## 真实链接商品

[CDOU · A2 弹力合身直筒牛仔裤 纯净冰川蓝](https://www.xiaohongshu.com/pc/goods/675d44395677c90001d9ecc9)

商品详情页展示售价 **¥590**，另展示附会员条件价格 **¥580**。主 `price` 保存 590，会员价另存 `conditionalPrices`。笔记卡片上的价格标签与详情页不同，以详情页为准。

## 品牌头像

Rarely Alike、ROARINGWILD 使用官网标志；Medium Well、CDOU 使用主页头像。SQUARE CIRCLE 官网以文字展示品牌名，没有头像图片，保存的是其**官方字标截图**（`official-wordmark-screenshot`），没有自行设计替代 Logo。

## 采集范围与边界

仅采集用户指定的 5 个公开来源及其中发现的商品 / 品牌介绍链接。官网以指定集合前 30 个商品为范围；小红书筛选展示服装或配饰的笔记，排除门店公告、书单、直播预告等纯资讯内容。

小红书只记录网页中实际展示的商品入口和规格，未推断 App 专属链接或隐藏库存。发现的商品链接已进入详情页采集；其余记录以 `not_exposed_in_web_note` 标记。小红书的临时图片 URL 可能过期，后续接入页面请优先使用已下载的本地图片。

此素材库独立于当前 Demo 的 `src/data`，本次没有替换现有页面的虚拟品牌或商品，也没有改变页面与购物流程。

## 复用

从浏览器导出的公开数据位于 `raw/`。下载和规范化工具：

```sh
python3 scripts/build-brand-capture.py --download
python3 scripts/verify-brand-capture.py
```

下载支持复用已存在的图片。完整解码验证与缩略图生成需要 Pillow；本次使用临时目录 `/tmp/sidewalk-image-validation` 中的 Pillow，未改动项目依赖。

`scripts/capture-local-receiver.py` 是采集时使用的临时本机接收器，已停止。图片和文案保留原来源记录；未将下载行为标为已取得品牌授权。
