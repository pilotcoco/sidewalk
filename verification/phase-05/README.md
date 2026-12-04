# PHASE 05 本地验收

范围：六家 9:1 独立店铺、四列规则网格、所选行下的唯一行内详情、图集与选项购买、首页/收藏/品类直达、关闭和返回位置恢复。PHASE 06 未启动；没有发布或修改旧 Demo。

`results.json` 保存浏览器实测。六店分别检查第 2 件（第 4 件后插入）及第 5 件（第 8 件后插入），同一时间一个面板、关闭后焦点返回原商品。另有 1280/1440/1920px 几何、缺货、详情与快捷加购、收藏/刷新、Back/Forward、旧锚点兼容和清理结果。

旧锚点首次加载曾出现面板展开但 scroll 未定位；原始失败保留在 `legacyDirect.top/stable`，修复后结果为 `legacyDirect.corrected/refreshed`，均聚焦 H2、面板 top=103.96px。Form & Fold 的六店入口测量发生于当前同一 URL，因此 y=755；切换其余新店入口均 y=0。

自动检查：`npm run check`（TypeScript + 31 tests / 6 files），`npm run build` 通过。主 JS 524.92kB，仍有 Vite >500kB 的包体建议。新测试逐件验证六店共 48 件的面板数量、顺序和内容；Outfit State 由既有状态测试验证，没有可见角色验收。

截图：

- `roaringwild-inline-reference.jpg`：实际参考站行内展开，未加购。
- `petal-frequency-store.jpg` / `a-small-hem-store.jpg`：品牌身份与工作室信息。
- `form-fold-inline-row.jpg` / `petal-inline-row.jpg`：首排下方的全宽详情。
- `form-fold-inline-detail.jpg`：完整选项购买区域。

商品摄影、第二张 SVG、规格和地址仍为示意；不代表真实 SKU。测试期间的同 SKU ×3 / $285 及收藏已通过 UI 清空，最终 Bag(0)、Wishlist 空。预览服务保持在 http://127.0.0.1:5173/。
