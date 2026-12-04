# 首页三栏宽度验收

首页由 10% / 80% / 10% 调整为 7% / 86% / 7%。固定导航同步收窄，长品牌名允许换行；窄栏内的用户角色位于访客组下方，保留原尺寸与行走行为。

实际浏览器覆盖 640、901、1440、1920px：导航文字正常换行、所有人物在右栏内、用户与访客不重叠，页面无横向溢出。1440px 下实测约为 100.8 / 1238.4 / 100.8px。数据见 [results.json](results.json)，901×852 截图见 [street-7-86-7.jpg](street-7-86-7.jpg)。

`npm run check`：TypeScript 与 41 项测试通过。`npm run build`：通过。修改文件为 src/styles/layout.css、src/styles/compact.css、tests/heroGeometry.test.ts。未执行购买、试穿或收藏操作；店内两栏比例及 Master Brief 保持原样。
