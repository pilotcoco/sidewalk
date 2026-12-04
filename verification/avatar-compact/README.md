# 小人区紧凑布局验收

范围：访客集中到截图红圈对应的上方偏左区域，80% 显示并保持逐店吸顶；用户角色 70% 显示，沿右侧通道随向下滚动行走。红/绿圈和箭头仅为位置标注，没有绘制进页面。

- 原用户 canvas 64×128 → 实测约44.80×89.59px；原访客32×64 → 25.59×51.20px，分别约70% / 80%。源 PNG atlas 不改。
- 访客聚集在128px高的区域，sticky top=144px。首页 Still Room → Cut & Matter，旧组 bottom≈80px且被裁切；新组 top=144px，自己的角色持续保留并往下移动。
- 店内从顶部下滚405px，用户偏移0→218.17px，motion=walking / direction=down，有像素步态与身体起伏；停止后 idle / animation=none。上滚至225px，偏移降至121.20px，朝向为 up / 背面。
- 桌面底部用户框 bottom=875.95<900；687px窗口 bottom=828.09<852，无横向溢出。用户走完整个页面进度，位置不在门店之间重置；窄栏采用上下分区避免重叠。
- TypeScript、38 tests / 7 files 与生产构建通过。QA console warning/error为空，Bag(0)/Wishlist空，未新增/移除购物或收藏数据，未清空存储。临时标签页关闭、viewport恢复，原预览继续运行。

`results.json` 保存实际 DOM 读数。`start.jpg` 为缩放后的初始观察；`walk-down.jpg` 为向下移动后的状态；`home-still-room.jpg` / `home-next-store.jpg` 显示两家不同访客组与用户的连续位置。访客仍明确为模拟，人物仍为可替换示意素材。
