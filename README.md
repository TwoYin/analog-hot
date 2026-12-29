<img src="assets/logo.svg" width="56" height="56" alt="Analog Hot">

# Analog Hot · 模拟 IC 日报

为模拟与混合信号 IC 工程师整理工程实录、论文、AI×模拟实践、行业动态与学习资料。[网站](https://analoghot.cn/) · [English](README.en.md)

<!-- install:start -->
**订阅 · Claude Code** · 依次运行 `/plugin marketplace add TwoYin/analog-hot` 和 `/plugin install analog-hot@analog-hot`。  
**Codex** · [查看个人级和项目级安装](#给你的-agent-订阅)。  
**RSS** · [全部](https://analoghot.cn/rss.xml) · [精选](https://analoghot.cn/rss-pick.xml)
<!-- install:end -->

## 最近精选

<!-- picks:start -->
- **scitex-eda 在 SKY130 完成四种模拟电路需求到版图检查** · 2026-12-25 · AI×模拟实践 · GitHub PR · [本站](<https://analoghot.cn/items/a3d632b4cb7b.html>) · [原文](<https://github.com/scitex-ai/scitex-eda/pull/1>)

  scitex-eda 面向 SKY130，把冻结需求转成可检查的模拟版图，覆盖环形振荡器、发送驱动器、时钟切片器和电荷泵。

- **Undine 用反相器和触发器交叉验证连线，刻意断开 Metal1 后两种 LVS 都检出故障** · 2026-12-25 · AI×模拟实践 · GitHub · 作者标准单元测试记录 · [本站](<https://analoghot.cn/items/0044dedb61a4.html>) · [原文](<https://github.com/kadomoto-lab/undine-eda/pull/94>)

  eleva4890 在 IHP 开放 PDK e73adb40 和 KLayout 0.30.12 下检查反相器驱动可复位触发器的版图。

- **SKY130A 上的 5 Gb/s SerDes，如何核查发射机、高速 I/O 和供电网络？** · 2026-12-25 · AI×模拟实践 · GitHub · 作者工程仓库与物理验证记录 · [本站](<https://analoghot.cn/items/c2a4d38c895f.html>) · [原文](<https://github.com/whitedeerpro-arch/serdes_sky130>)

  whitedeerpro-arch 公布 SKY130A 1.8 V 双速率 SerDes。

- **LLM 编码代理在 Cadence Virtuoso 完成 SKY130 全定制 SRAM 设计** · 2026-12-24 · AI×模拟实践 · GitHub repository README · [本站](<https://analoghot.cn/items/41fe26a99a05.html>) · [原文](<https://github.com/krishmehtagit/llm-agent-sram-sky130>)

  这是一个研究工件：让 OpenAI Codex 编码代理在 Cadence Virtuoso/Spectre/PVS/Quantus 商用流程中仅靠脚本操作，完成 SKY130 工…

- **用 Astra 和 Claude Code 复现 65 nm 噪声整形 SAR ADC，打开瞬态噪声后只比目标多 0.01 位** · 2026-12-24 · AI×模拟实践 · GitHub · 作者工程记录与仿真结果 · [本站](<https://analoghot.cn/items/3af052c44fae.html>) · [原文](<https://github.com/why250/JSSC2021-AI-Driven-NS-SAR-ADC-Reproduction>)

  why250 记录用 GPT-6.3 Astra 和 Claude Code 从原理图到版图、后仿复现 JSSC 2021 噪声整形 SAR ADC 的过程，未单列两个模型的贡献。

- **Magic 扩展 KLayout 参数化单元导入与提取，Claude 排查参数丢失误报** · 2026-12-24 · AI×模拟实践 · Magic · 版本变更日志 · [本站](<https://analoghot.cn/items/326b1d5c6aad.html>) · [原文](<https://github.com/RTimothyEdwards/magic/releases/tag/8.3.720>)

  Magic 8.3.720 提供按器件编写的导入与提取过程，允许在从 GDS 导入 KLayout 参数化单元时调整属性，并通过 Tcl 和 Magic 命令定制提取记录。

- **共质心约束能否排得下？Clay 在画图前识别两组冲突** · 2026-12-24 · AI×模拟实践 · GitHub · 作者复现实验记录 · [本站](<https://analoghot.cn/items/454fe0997e9c.html>) · [原文](<https://github.com/bzr2915/clay/pull/10>)

  luzhoushu 对 SKY130 输入管排布进行穷举对照，先按共质心硬约束或最小间距请求筛选 AA 和 BB 分组，再验证指序、尺寸、质心、DRC 和局部 LVS。

- **让 Claude 写版图脚本还是开发版图工具？一次性单元和可维护单元库的取舍** · 2026-12-23 · AI×模拟实践 · Xschem and OS EDA · 工程师方法评论 · [本站](<https://analoghot.cn/items/b51506f9a585.html>) · [原文](<https://xschem.blogspot.com/2026/12/a-tale-of-two-ai-assisted-layout.html>)

  Ananth Chellappa 对比了按电路写 Python 脚本与让 Claude 开发可复用版图工具的做法。

- **2 MHz 杂散降了 9 dB，为什么分数 N PLL 的最大杂散反而恶化 17.6 dB？** · 2026-12-23 · AI×模拟实践 · GitHub · 闭环联合仿真记录和作者勘误 · [本站](<https://analoghot.cn/items/1c678e51c286.html>) · [原文](<https://github.com/Manimohan05/SG13G2_2.4GHz_LC_VCO_FPLL/commit/7664c23b7b55bde4a42eacdd4308bf4cb4b42378>)

  Manimohan05 对 IHP SG13G2 分数 N PLL 做了 100 微秒闭环联合仿真，统一取锁定后的 80 至 100 微秒比较。
<!-- picks:end -->

<!-- stats:start -->
近 7 天精选 9 条，这里列最新 12 条，全部见 [往期](daily/)
<!-- stats:end -->

条目以网站为准，网站撤回后，下次同步会从本库删除。

## 给你的 Agent 订阅

### Codex

**个人级** · 浅克隆到临时目录，将 Skill 装入 `~/.agents/skills/`。

<!-- install-codex:start -->
```sh
( tmp="${TMPDIR:-/tmp}/analog-hot-$$"; mkdir -m 700 "$tmp" && { trap 'rm -rf "$tmp"' EXIT; git clone --depth 1 'https://github.com/TwoYin/analog-hot.git' "$tmp/repo" && mkdir -p "$HOME/.agents/skills" && cp -R "$tmp/repo/skills/analog-hot" "$HOME/.agents/skills/"; } )
```
<!-- install-codex:end -->

**项目级** · 先克隆本库，然后在你自己的项目根目录运行以下命令。将 `/path/to/analog-hot` 换成你克隆本库的位置。

```sh
mkdir -p .agents/skills && cp -R "/path/to/analog-hot/skills/analog-hot" .agents/skills/
```

然后在 Codex 里输入 `$analog-hot`，例如问「最近有什么 LDO 设计的论文或工程实践？」查询脚本需要 Node.js 20 或更新版本。

### Claude Code

在 Claude Code 中运行上方订阅区的两条命令，先添加市场，再安装插件。已克隆本库时，可在本库目录用一行命令安装。

```sh
claude plugin marketplace add "$PWD" && claude plugin install analog-hot@analog-hot
```

**任意能读网页的 Agent** · 复制这段提示词到每日任务。

> 每天读取 https://analoghot.cn/llms.txt，从公开条目索引 https://analoghot.cn/items.json 取精选。以索引的 generatedAt 对应的北京时间日期为准，按日倒序查看近 7 个日历日（含当天）内 pick 为 true 的条目，不足 6 条时扩到 14 天，最多给 12 条。按需读 https://analoghot.cn/items/条目ID.md 的「导读」与「来源」。用我的语言逐条给出短导读、本站链接和原文链接。查不到的条目或细节请明确说明。导读是转述，数字以原文为准。

## RSS

[全部](https://analoghot.cn/rss.xml) · [精选](https://analoghot.cn/rss-pick.xml) · [AI×模拟实践](https://analoghot.cn/rss-ai.xml) · [论文](https://analoghot.cn/rss-paper.xml) · [学习](https://analoghot.cn/rss-learn.xml)

## 优质信息源

[按方向浏览研究者、作者和机构](SOURCES.md)。

## 往期

[按日期查看收录条目](daily/)。

## 参与

欢迎在本库 Issues 推荐信源、纠正内容或申请撤回。作者可申请撤下自己的内容。见 [参与指南](CONTRIBUTING.md)。

## 许可

代码采用 [MIT](LICENSE)。标题与导读 © Analog Hot，采用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。原文版权归原作者，本库只给链接。
