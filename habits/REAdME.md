
# 习惯打卡 v1

一个用来记录每日习惯的小网页：添加习惯、今日打卡、查看连续天数和累计次数。

![习惯打卡页面](screenshot.png)

## 功能

- 添加习惯（名称必填，最多 20 个字）
- 今日打卡 / 撤销今日
- 连续打卡天数、累计打卡次数
- 顶部统计：今日已打卡 X / Y 个习惯 · 累计打卡 Z 次
- 删除习惯前会弹确认
- 数据存在浏览器 localStorage，刷新不丢

## 怎么打开

- 线上：https://markflt16.github.io/vibe-coding-lab/habits/
- 本地：双击 `habits/index.html`

## 文件

- `index.html`：页面结构
- `style.css`：样式（含手机适配）
- `app.js`：逻辑（打卡、连续天数、统计）
- 规格：`../habits-spec.md`

## 数据

- localStorage 键名：`habits`
- 每条习惯：`{ name, records: ["2027-01-02", ...] }`
