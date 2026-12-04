# 五家真实品牌、分类和小人交互验收

采集接入：ROARINGWILD、Rarely Alike、CDOU、SQUARE CIRCLE、Medium Well，每家30条、首页精选12条。第六个位置按用户确认移除。150条中91条真实商品、59条补拟预览保持来源及价格标记，570组采集规格不改。缺失规格的预览不允许加购。

实际浏览器验证：

- 1280×720 首页共60张卡、五个导航与五个独立访客组，17张 Hero 图片全部加载；五家店内均30张卡及唯一行内详情，来源链接和完整图集可访问。
- SQUARE CIRCLE 17张缩略图最初撑宽详情，已修复；最后一张可选，缩略图在自身容器横向滚动。results.json 的最初 brandStoreEvidence 保留修复前记录，squareGalleryEvidence / galleryOverflowFixed 是修复后结果。
- 分类菜单直接打开 Bottoms（52条）、Tops（71条），两者均包含五个品牌，保留右侧用户小人，不错误归属访客组。
- 两条CDOU裤装预览分别点击后同时红心，换装只取最后一条；红心扩散动画存在，Bag(0)。刷新后两条心形仍为实心；再次点击可重新触发反馈。
- 仅在独立5174预览通过UI加入CDOU真实规格与ROARINGWILD真实规格，分别显示CNY590与USD108，分币种小计；刷新后Bag(2)、上下装均保留。之后通过UI逐项移除本次两件商品并重置默认衣服，未在日常5173购物状态做此测试。
- 首屏人物实测35.84×71.68px，idle为hero-companion-idle及pixel-step；交接后右栏人物44.8×89.6px且首屏人物隐藏。
- 页脚只包含字标和第一段；1280×720及695×852下小人走入文案下方中央留白，footer-avatar-pace生效，与文字矩形不相交。上滚中段退出同样不遮字。减少动态模式关闭踏步、踱步，静态页脚位置仍不遮字。
- 695×852分类无页面横向溢出。771px当前窗口实测全部71个Tops卡片名称与价格矩形不相交，窄窗口改为名称与价格分行，外层仍四列。
- 普通与减少动态预览的console warning/error为空。临时标签和5174服务已关闭；日常5173展示Tops分类，保留为用户预览。

`npm run check`：TypeScript与51项测试（9文件）通过。`npm run build`：通过，应用包约634kB / gzip81kB，有Vite默认体积建议提示。未更改Master Brief、sidewalk-demo、任何远端服务、支付或真实库存。

[分类及独立红心](category-hearts.jpg) · [真实商品](roaringwild-products.jpg) · [页脚小人](footer.jpg) · [首屏](hero.jpg) · [分币种购物袋](mixed-currency-bag.jpg) · [测量记录](results.json)
