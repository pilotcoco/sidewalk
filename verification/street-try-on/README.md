# Hero / 规则商品网格 / 试穿与加号验收

- 日常 5173 的 Hero：标题 90% 字号，上方全大写短文案，11px 灰色无下划线提示。
- 独立 5174 临时生产预览，未改变日常页面购物/穿搭状态，验收后标签页和服务已关闭。
- 六家首页统一两列、每家 6 件方图，行对齐、无 CSS 白框/灰度，每家结尾唯一 Step inside。
- 首页 36 张、六店共 48 张商卡均有粉色试穿心形和图下加号。
- 试穿 Ink 上衣时 Bag(0)，心形 0.85s 放大淡出并立即换装；跨店试穿 Blue 裙装不改变 Bag(2)。
- 未选 SKU 点 + 只展开选项；Silver/L 禁用，选择 Silver/M 后 Bag(0)，点 + 才加购。可见按钮再次加购前后 scrollY=2016；首次屏外定位的浏览器自动滚动见原始结果。
- 店内详情唯一展开、关闭正常。六店无 console warning/error；UI 移除测试购买后 Bag(0)，独立试穿保留。
- 39 项测试、TypeScript、生产构建通过。
- results.json 为实际浏览器数据；hero-live.jpg 为日常 Hero，try-on-heart.jpg 为试穿瞬间，regular-color-grid.jpg 为 Petal Frequency 网格，plus-add.jpg 为加购反馈。
