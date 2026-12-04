# PHASE 06 验收记录

范围：右侧 10% 的分层像素角色、上下滚动行走/idle、加购自动换装及模拟访客。PHASE 05 已验收；PHASE 07 未启动。没有发布、合并、权限或旧 Demo 变更。

## 实测

- 初始 Bag(0)、Wishlist 空、白 T / 短裤 / 鞋。下滚采样 walking / down / 50% 0%；停止 idle / animation=none。上滚 walking / up / 50% 100%；停止 idle / 0% 100%。鼠标点击前后角色坐标不变。
- 七次详情加购：上衣 → 下装 → 连衣裙 → 新上衣 → 外套 → 帽 → 鞋；实际图层及可访问说明同步变化。裙装覆盖上下装，新上衣恢复先前下装；每次 scrollY 差值 0、不跳页、不强制抽屉。
- 刷新与六店切换均保留 Bag(7) 及跨品牌穿搭；各店 24 / 18 / 12 / 9 / 21 / 14 here now，均明确 Simulated visitors，展示三位不同访客。两次观察的访客 transform / atlas frame 不同，动作处于有限区域内。
- 首页 Blue/M 下装 Quick Add 后 Bag(8)，只更新下装；56px 操作带、scrollY=4566.5、当前页面保持，详情未展开。
- 首页原生点击进入 Petal Frequency 详情、切换跨行、返回后 scrollY=4629、品牌与穿搭保留。首次 locator 点击会先滚动到目标商品，前采样在章节标题，结果不能直接比较；原始记录在 home.firstAttempt，原生点击复测的准确采样在 home.before/returned。
- 1280 / 1440 / 1920px 右栏 128 / 144 / 192px，所有角色矩形完整在其内，无页面横向溢出。栏内 pointer-events:none，不遮挡或截获商品操作。
- 通过购物袋 UI 仅移除本次新增的 8 个 SKU；逐次看到前一件裤子、裙装、原上下装回退。最终 Bag(0)、Wishlist 空、默认穿搭；刷新后相同。未直接改动/清空 LocalStorage。
- 清理后新鲜刷新捕获的 console warning/error 为空。

## 验证与文件

`npm run check`：TypeScript + 36 tests / 7 files；`npm run build` 通过，78 modules，CSS 33.16kB、JS 529.26kB（gzip 149.84kB）。Vite 的 >500kB 包体建议仍在。详细 DOM / UI 证据见 results.json。

主要变更：

- src/components/avatar/AvatarArea.tsx、PixelAvatar.tsx：右栏、分层渲染及可访问穿搭说明。
- src/features/avatar/layers.ts、motion.ts、useScrollWalk.ts：SKU 图层、方向/边界及局部滚动更新。
- src/data/mockVisitors.ts、src/features/presence/provider.ts：可替换模拟数据与服务边界。
- src/styles/avatar.css、layout.css、global.css：轻量右栏与像素帧动画。
- scripts/create-avatar-sprites.py、public/assets/avatars/、manifest.json：原创 81 个静态透明层及 81 个 5×2 图集。
- tests/avatar.test.tsx：渲染顺序/回退、图集有效性、方向边界、访客隔离。
- README.md、docs/IMPLEMENTATION_PLAN.md、ASSET_GUIDE.md、REFERENCE_NOTES.md：本阶段状态及替换说明。

## 截图

- default-avatar.jpg：默认衣着及店内三位模拟访客。
- red-dress-outfit.jpg：连衣裙替换上下装。
- cross-brand-outfit.jpg：跨品牌上衣/下装/外套/鞋/帽组合。
- street-visitors.jpg、street-quick-add-outfit.jpg：街道原布局中的人物与快捷换装。
- final-clean-preview.jpg：清理测试商品后的默认穿搭与本地预览。

## 限制与预览

正式人物参考图未提供；当前原创修长像素人物是可替换占位，不能宣称已完成参考美术验收。访客全部模拟，不接实时服务；减少动态偏好有实现，但当前浏览器没有系统媒体偏好模拟入口，本轮未做该分支视觉实测。商品摄影及规格仍为示意数据。

本地服务保持运行：http://127.0.0.1:5173/。当前停在 PHASE 06 验收，未启动 PHASE 07。
