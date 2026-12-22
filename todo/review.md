# Day 6 代码审查记录（2026-12-26）

- 审查对象：`todo/app.js`、`todo/index.html`
- P0：无
- P1：删除待办没有确认，误点会直接丢数据。
- P2：提示用 alert 弹窗，体验一般；localStorage 数据损坏时页面会报错。
- 已修复：删除前加 confirm("确定删除这条待办吗？")；点取消不删，点确定才删。
- 验证：点删除 → 弹框 → 取消，待办还在；确定，待办消失，刷新后也没回来。

- 审查对象：todo/app.js、todo/index.html
- P1：删除没有确认 → 已修复：删除前加 confirm 确认框
- P2：alert 提示体验一般；localStorage 数据损坏时页面会报错（后续处理）