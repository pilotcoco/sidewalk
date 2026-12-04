# 用户批注修订验收

范围：恢复 Hero 加粗口号与上海副标题，导航改为 Walk by category / Walk by designer，并将持续跟随的用户角色与逐店吸顶的访客组分离。

- `desktop.jpg` / `narrow.jpg`：实际桌面与 557px 首屏，口号 700 字重；副标题为 Discover 17 independent fashion labels from Shanghai.，保留滚动提示和 17 张图片。
- `presence-boundary.jpg` / `presence-next-store.jpg`：Form & Fold 的旧组在店铺边界被推动离开，Petal Frequency 的组进入。自己的区域始终 top=80px。Still Room → Cut & Matter 也通过实际滚动验证。
- `results.json`：六组高度逐一等于源店铺高度、店内吸顶与两处换组、窄窗口和文案退场/反向还原、详情开/关后的高度恢复。
- 详情高度 1854.36→2770→1854.36px，访客块同步；右侧轨道不撑大中央内容。687px 店内无横向溢出。
- TypeScript、38 tests / 7 files、生产构建通过。独立 QA 页面 console warning/error 为空，Bag(0)/Wishlist 空，未加购/收藏或清空存储。临时 QA 标签页已关闭、viewport override 已恢复；原日常预览继续运行。

初次复用用户正在批注的标签页时，滚动位置被并行浏览改变，未把该次采样视为布局结论。随后在独立标签页重新取证，本目录截图和 JSON 已替换为完整的稳定结果；用户原标签页不再被导航或滚动。
