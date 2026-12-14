---
name: analog-hot
description: 查询模拟 IC（analog IC、mixed-signal IC）新闻、论文、工程实践、AI×模拟、今日精选、信息源或某个电路方向的近期进展。适用于查找 ADC、LDO、基准源、射频等方向的动态。
---

# Analog Hot 模拟 IC 日报

使用 Node.js 20+ 运行本 Skill 目录下的 `scripts/query.mjs`。脚本会筛选公开索引并按需读取条目导读。直接用查询结果回答即可，无需把整份网站索引读入上下文。相对路径以下面的 Skill 目录为基准。

```sh
node scripts/query.mjs today
node scripts/query.mjs picks --days 14
node scripts/query.mjs search LDO --days 30 --section paper
node scripts/query.mjs item <条目ID>
node scripts/query.mjs sources ADC
```

- 「今天有什么」先用 `today`。近 7 个日历日的精选不足 6 条时会取近 14 天。想查一段明确的时间用 `picks --days N` 或 `search --days N`。
- `search` 可匹配标题、来源、作者、主题和方向。栏目可用 `ai`、`paper`、`industry`、`learn`。要展开搜索结果，取其 ID 再用 `item`。
- 需要结构化结果时，给任意命令加 `--json`。显示 GitHub 备用快照时，保留其数据日期。
- 用用户的语言回答，附上每条信息的原文链接。导读是 Analog Hot 对原文的转述，数字及其测量、仿真条件以原文为准。
- 查不到内容时说清检索范围与缺项。内容和链接须来自查询结果，避免补写未核实的详情。
